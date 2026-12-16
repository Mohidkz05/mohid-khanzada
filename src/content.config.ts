import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    description: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    category: z.enum(['AI', 'Web', 'Tools', 'Data', 'Audio']),
    status: z.enum(['shipped', 'in-progress']),
    repo: z.url().optional(),
    live: z.url().optional(),
    order: z.number(),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string(),
    hypothesis: z.string(),
    metric: z.string(),
    started: z.coerce.date(),
    checkBy: z.coerce.date().optional(),
    ended: z.coerce.date().optional(),
    status: z.enum(['scheduled', 'running', 'arrived', 'cancelled']),
    result: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, lab, writing };
