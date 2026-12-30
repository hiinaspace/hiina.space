import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ base: './content', pattern: '*.{md,mdx}' }),
  schema: z.object({ title: z.string().optional() }),
});

const schema = z.object({ title: z.string(), date: z.coerce.date() });
const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '*.{md,mdx}' }),
  schema,
});
// gitignored, and only shown by `just preview`
const drafts = defineCollection({
  loader: glob({ base: './content/drafts', pattern: '*.{md,mdx}' }),
  schema: schema.partial(),
});

export const collections = { pages, posts, drafts };
