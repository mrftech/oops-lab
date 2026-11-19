import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One markdown file per project in src/content/projects. The file name is the slug,
// which is also the key used by the love counter, so don't rename a file after launch.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One line: what it is, or the question it asks. */
    tagline: z.string(),
    status: z.enum(['live', 'testing', 'building', 'archived']),
    tags: z.array(z.string()).default([]),
    /** Position in the index (lowest first). Also shown as the entry number. */
    order: z.number(),
    /** Where the project lives. Leave out while it isn't public. */
    url: z.url().optional(),
    /** Last meaningful update, e.g. 2026-11-20. Shown when set. */
    updated: z.coerce.date().optional(),
    /** Placeholder entry: shows the "placeholder" note on the home page. */
    sample: z.boolean().default(false),
  }),
});

export const collections = { projects };
