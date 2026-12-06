import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every .md file in a course folder is one lesson: src/content/lessons/web/first-website.md.
// Its id is the folder plus the file name ("web/first-website"), which is also its URL:
// /courses/web/first-website/. The folder name must be a course id from src/data/courses.ts.
const lessons = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(), // position inside its course: 1, 2, 3...
    summary: z.string(),
    serves: z.string(),
    minutes: z.number().int().positive(), // how long the lesson takes
    ingredients: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

// A course's optional intro, shown on its overview page above the lessons.
// The file name is the course id: src/content/courses/web.md belongs to the web course.
const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses' }),
});

export const collections = { lessons, courses };
