import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const LANGS = ['tr', 'en', 'fr'] as const;
export const PROFESSIONS = [
  'software',
  'medicine',
  'law',
  'design',
  'psychology',
  'student',
] as const;

const shiftStepSchema = z.object({
  headline: z.string().min(4).max(110),
  detail: z.string().min(8).max(240),
});

const verdictSchema = z.object({
  score: z.string().min(2).max(20),
  label: z.string().min(4).max(80),
  summary: z.string().min(12).max(320),
  comparisons: z
    .array(
      z.object({
        metric: z.string().min(2),
        candidate: z.string().min(2),
        baseline: z.string().min(2),
      })
    )
    .optional()
    .default([]),
});

const commentSchema = z.object({
  id: z.string().min(2),
  author: z.string().min(2),
  role: z.string().min(2),
  timeAgo: z.string().min(2),
  text: z.string().min(6),
  likes: z.number().int().min(0),
});

const signalSchema = z.object({
  id: z.string().regex(/^SIG-\d{4}-\d{3,}$/),
  translationKey: z.string().min(2),
  lang: z.enum(LANGS),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  editorId: z.string().min(2),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  readTimeMinutes: z.number().int().min(1).max(30),
  profession: z.enum(PROFESSIONS),
  secondaryProfessions: z.array(z.enum(PROFESSIONS)).optional().default([]),
  signalStrength: z.enum(['high', 'emerging', 'structural']),
  gundemTitle: z.string().min(6).max(90),
  title: z.string().min(10).max(160),
  subtitle: z.string().min(15).max(300),
  sourcePlatforms: z.array(z.string().min(2)).min(2),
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
    summary: z.array(z.string().min(12)).min(2).max(4),
    keyMetric: z.object({
      value: z.string().min(1),
      label: z.string().min(4),
    }),
    whoFeelsItFirst: z.string().min(8),
  }),
  deepDive: z.object({
    analysis: z.array(z.string().min(20)).min(2),
    actionItems: z
      .array(
        z.object({
          timeframe: z.string().min(2),
          title: z.string().min(4),
          detail: z.string().min(12),
        })
      )
      .min(2),
    watchOut: z.string().min(12),
  }),
  mentalModel: z.string().min(15).max(260),
  sources: z
    .array(
      z.object({
        name: z.string().min(2),
        type: z.string().min(2),
        url: z.string().url(),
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
