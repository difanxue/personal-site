import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { toolIds } from './lib/lab';

const shared = {
  date: z.coerce.date(),
  lang: z.string().default('en'),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
};
const title = z.string().trim().min(1);
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    ...shared, title, summary: title,
    cover: z.string().optional(),
    status: z.string().optional(),
    featured: z.boolean().default(false),
    repo: z.url().optional(),
    demo: z.url().optional(),
    lab: z.enum(toolIds).optional(),
  }),
});
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    ...shared, title,
    summary: z.string().optional(),
    project: z.string().optional(),
  }),
});
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({ ...shared, title: title.optional() }),
});

export const collections = { projects, posts, notes };
