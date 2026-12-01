/**
 * Multi-Provider LLM Adapter for AtmacaLog 5-Stage Autonomous Pipeline
 *
 * Supported providers (selected via LLM_PROVIDER or auto-detected from secrets):
 *  1. github-models -> https://models.github.ai/inference/chat/completions
 *                      Auth: GITHUB_MODELS_TOKEN || LLM_API_KEY || GITHUB_TOKEN (with models:read)
 *  2. openai        -> OpenAI / OpenAI-compatible Chat Completions endpoint
 *                      Auth: OPENAI_API_KEY || LLM_API_KEY
 *  3. gemini        -> Google Gemini via @google/genai
 *                      Auth: GEMINI_API_KEY || GOOGLE_API_KEY
 *  4. anthropic     -> Anthropic Messages API
 *                      Auth: ANTHROPIC_API_KEY
 */

const GITHUB_MODELS_URL = 'https://models.github.ai/inference/chat/completions';
const OPENAI_DEFAULT_URL = 'https://api.openai.com/v1/chat/completions';
const ANTHROPIC_DEFAULT_URL = 'https://api.anthropic.com/v1/messages';

export function parseJsonSafe(raw) {
  if (typeof raw !== 'string' || !raw.trim()) {
    throw new Error('Model returned empty response when JSON was expected.');
  }
  const trimmed = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    const startObj = trimmed.indexOf('{');
    const endObj = trimmed.lastIndexOf('}');
    if (startObj !== -1 && endObj > startObj) {
      return JSON.parse(trimmed.slice(startObj, endObj + 1));
    }
    throw new Error(`Could not parse JSON from model output: ${trimmed.slice(0, 240)}`);
  }
}

export function resolveProviderConfig(env = process.env) {
  const explicit = (env.LLM_PROVIDER || '').trim().toLowerCase();

  const ghModelsToken = (env.GITHUB_MODELS_TOKEN || '').trim();
  const llmApiKey = (env.LLM_API_KEY || '').trim();
  const openaiKey = (env.OPENAI_API_KEY || '').trim();
  const geminiKey = (env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '').trim();
  const anthropicKey = (env.ANTHROPIC_API_KEY || '').trim();
  const ghToken = (env.GITHUB_TOKEN || '').trim();

  // Detect GitHub PAT pasted into LLM_API_KEY
  const llmKeyLooksLikeGitHub = /^(github_pat_|ghp_|ghs_|gho_)/.test(llmApiKey);

  let provider = explicit;
  if (!provider) {
    if (ghModelsToken || llmKeyLooksLikeGitHub) provider = 'github-models';
    else if (openaiKey) provider = 'openai';
    else if (geminiKey) provider = 'gemini';
    else if (anthropicKey) provider = 'anthropic';
    else if (llmApiKey) provider = 'openai';
    else if (ghToken) provider = 'github-models';
  }

  if (provider === 'github' || provider === 'github_models' || provider === 'github-models') {
    const apiKey = ghModelsToken || (llmKeyLooksLikeGitHub ? llmApiKey : '') || ghToken;
    return {
      provider: 'github-models',
      apiKey,
      baseUrl: (env.LLM_BASE_URL || GITHUB_MODELS_URL).trim(),
      model: (env.LLM_MODEL || 'openai/gpt-4.1').trim(),
      skepticModel: (env.LLM_SKEPTIC_MODEL || env.LLM_MODEL || 'openai/gpt-4.1').trim(),
    };
  }

  if (provider === 'openai') {
    return {
      provider: 'openai',
      apiKey: openaiKey || llmApiKey,
      baseUrl: (env.LLM_BASE_URL || OPENAI_DEFAULT_URL).trim(),
      model: (env.LLM_MODEL || 'gpt-4.1').trim(),
      skepticModel: (env.LLM_SKEPTIC_MODEL || env.LLM_MODEL || 'gpt-4.1').trim(),
    };
  }

  if (provider === 'anthropic') {
    return {
      provider: 'anthropic',
      apiKey: anthropicKey || llmApiKey,
      baseUrl: (env.LLM_BASE_URL || ANTHROPIC_DEFAULT_URL).trim(),
      model: (env.LLM_MODEL || 'claude-sonnet-4-20250514').trim(),
      skepticModel: (env.LLM_SKEPTIC_MODEL || env.LLM_MODEL || 'claude-sonnet-4-20250514').trim(),
    };
  }

  if (provider === 'gemini') {
    return {
      provider: 'gemini',
      apiKey: geminiKey || llmApiKey,
      baseUrl: '',
      model: (env.LLM_MODEL || env.ATMACALOG_MODEL || 'gemini-2.5-pro').trim(),
      skepticModel: (env.LLM_SKEPTIC_MODEL || env.ATMACALOG_SKEPTIC_MODEL || 'gemini-2.5-pro').trim(),
    };
  }

  return { provider: 'none', apiKey: '', baseUrl: '', model: '', skepticModel: '' };
}

async function fetchWithRetry(url, init, retries = 2) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90_000);
    try {
      const res = await fetch(url, { ...init, signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) return res;

      const body = await res.text().catch(() => '');
      const retryable = res.status === 429 || res.status >= 500;
      if (!retryable || attempt === retries) {
        throw new Error(`HTTP ${res.status} from ${new URL(url).hostname}: ${body.slice(0, 320)}`);
      }
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    }
  }
  throw lastErr;
}

export class LlmClient {
  constructor(config = resolveProviderConfig()) {
    this.config = config;
    this.geminiSdk = null;
  }

  ensureConfigured() {
    if (!this.config.provider || this.config.provider === 'none' || !this.config.apiKey) {
      throw new Error(
        'No LLM credentials configured. Set GITHUB_MODELS_TOKEN (or GitHub Actions GITHUB_TOKEN with models:read), OPENAI_API_KEY, GEMINI_API_KEY, or ANTHROPIC_API_KEY.'
      );
    }
  }

  async generateJson({ system, prompt, schema, temperature = 0.2, useSkepticModel = false }) {
    this.ensureConfigured();
    const model = useSkepticModel ? this.config.skepticModel : this.config.model;
    const schemaInstruction = schema
      ? `\n\nReturn ONLY a valid JSON object strictly matching this JSON Schema (no markdown fences, no commentary):\n${JSON.stringify(schema)}`
      : '\n\nReturn ONLY a valid JSON object (no markdown fences, no commentary).';

    if (this.config.provider === 'github-models' || this.config.provider === 'openai') {
      const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      };
      if (this.config.provider === 'github-models') {
        headers['Accept'] = 'application/vnd.github+json';
        headers['X-GitHub-Api-Version'] = '2022-11-28';
      }

      const res = await fetchWithRetry(this.config.baseUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          temperature,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: `${system}${schemaInstruction}` },
            { role: 'user', content: prompt },
          ],
        }),
      });

      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content;
      return parseJsonSafe(typeof content === 'string' ? content : JSON.stringify(content));
    }

    if (this.config.provider === 'anthropic') {
      const res = await fetchWithRetry(this.config.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.config.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model,
          max_tokens: 8192,
          temperature,
          system: `${system}${schemaInstruction}`,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      const data = await res.json();
      const text = (data?.content || [])
        .filter((b) => b?.type === 'text')
        .map((b) => b.text)
        .join('\n');
      return parseJsonSafe(text);
    }

    if (this.config.provider === 'gemini') {
      if (!this.geminiSdk) {
        const { GoogleGenAI } = await import('@google/genai');
        this.geminiSdk = new GoogleGenAI({ apiKey: this.config.apiKey });
      }
      const response = await this.geminiSdk.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: `${system}${schemaInstruction}`,
          temperature,
          responseMimeType: 'application/json',
        },
      });
      const text = typeof response?.text === 'string' ? response.text : '';
      return parseJsonSafe(text);
    }

    throw new Error(`Unsupported LLM provider: ${this.config.provider}`);
  }
}
