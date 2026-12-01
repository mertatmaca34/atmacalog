import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const LANGS = ['en', 'es', 'de', 'fr', 'pt', 'tr'] as const;
export const PROFESSIONS = [
  'software',
  'medicine',
  'law',
  'design',
  'psychology',
  'student',
] as const;

export const EDITOR_IDS = [
  'mert-models',
  'kaan-eng',
  'kerem-law',
  'selin-med',
  'defne-design',
  'ece-edu',
] as const;

const httpUrlSchema = z.url({ protocol: /^https?$/ });

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be YYYY-MM-DD')
  .refine((val) => {
    const [y, m, d] = val.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, 'Must be a valid calendar date');

const shiftStepSchema = z.object({
  headline: z.string().trim().min(4).max(120),
  detail: z.string().trim().min(8).max(260),
});

const verdictSchema = z.object({
  score: z.string().trim().min(2).max(24),
  label: z.string().trim().min(4).max(90),
  summary: z.string().trim().min(12).max(340),
  comparisons: z
    .array(
      z.object({
        metric: z.string().trim().min(2),
        candidate: z.string().trim().min(2),
        baseline: z.string().trim().min(2),
      })
    )
    .optional()
    .default([]),
});

const commentSchema = z.object({
  id: z.string().trim().min(2),
  author: z.string().trim().min(2),
  role: z.string().trim().min(2),
  timeAgo: z.string().trim().min(2),
  text: z.string().trim().min(6),
  likes: z.number().int().min(0),
});

const signalSchema = z.object({
  id: z.string().regex(/^SIG-\d{4}-\d{3,}$/),
  translationKey: z.string().trim().min(2).max(120),
  lang: z.enum(LANGS),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  editorId: z.enum(EDITOR_IDS),
  publishedAt: isoDateSchema,
  readTimeMinutes: z.number().int().min(1).max(30),
  profession: z.enum(PROFESSIONS),
  secondaryProfessions: z.array(z.enum(PROFESSIONS)).optional().default([]),
  signalStrength: z.enum(['high', 'emerging', 'structural']),
  gundemTitle: z.string().trim().min(6).max(95),
  title: z.string().trim().min(10).max(165),
  subtitle: z.string().trim().min(15).max(320),
  sourcePlatforms: z.array(z.string().trim().min(2)).min(2),
  stats: z.object({
    likes: z.number().int().min(0),
    comments: z.number().int().min(0),
    saves: z.number().int().min(0),
  }),
  verdict: verdictSchema.optional(),
  shift: z.object({
    trigger: shiftStepSchema,
    commoditized: shiftStepSchema,
    newValue: shiftStepSchema,
  }),
  fieldPulse: z.object({
    summary: z.array(z.string().trim().min(12)).min(2).max(4),
    keyMetric: z.object({
      value: z.string().trim().min(1).max(60),
      label: z.string().trim().min(4).max(220),
    }),
    whoFeelsItFirst: z.string().trim().min(8).max(240),
  }),
  deepDive: z.object({
    analysis: z.array(z.string().trim().min(20)).min(2),
    actionItems: z
      .array(
        z.object({
          timeframe: z.string().trim().min(2).max(40),
          title: z.string().trim().min(4).max(120),
          detail: z.string().trim().min(12).max(320),
        })
      )
      .min(2),
    watchOut: z.string().trim().min(12).max(340),
  }),
  mentalModel: z.string().trim().min(15).max(280),
  sources: z
    .array(
      z.object({
        name: z.string().trim().min(2),
        type: z.string().trim().min(2),
        url: httpUrlSchema,
      })
    )
    .min(1),
  initialComments: z.array(commentSchema).optional().default([]),
});

const signals = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content' }),
  schema: signalSchema,
});

export const collections = { signals };
