import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 成果物．src/content/works/ に Markdown を1つ足すと Works に載る．
const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['公開中', '運用中', '開発中', '企画中']),
    category: z.string(),
    tech: z.array(z.string()),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    order: z.number(),
    // true にすると Works，Skills，Top に載らない（ファイルは残す）
    draft: z.boolean().default(false),
  }),
});

// 学習・開発記録．src/content/log/ に日付付きの Markdown を足す．
const log = defineCollection({
  loader: glob({ base: './src/content/log', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { works, log };
