import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    tags: z.array(z.string()),
    order: z.number(),
    repo: z.url().optional(),
    note: z.string().optional(),
    badge: z.string().optional(),
  }),
});

export const collections = { projects };
