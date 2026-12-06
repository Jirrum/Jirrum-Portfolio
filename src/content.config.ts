import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { paths } from './data/docs';

const pathIds = paths.map((p) => p.id) as [string, ...string[]];

// Every .md file in src/content/lessons is one lesson; its file name becomes its id (and URL).
const lessons = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    path: z.enum(pathIds), // must be one of the ids in src/data/docs.ts
    order: z.number().int().positive(), // position inside its path: 1, 2, 3...
    summary: z.string(),
    serves: z.string(),
    time: z.string(),
    level: z.string(),
    ingredients: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

export const collections = { lessons };
