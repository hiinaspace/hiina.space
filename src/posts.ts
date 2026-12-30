import { getCollection } from 'astro:content';

export const day = (d: Date) => d.toISOString().slice(0, 10);

/** Posts, newest first. Drafts come before them, and only in the dev server. */
export async function allPosts() {
  const posts = (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
  const drafts = import.meta.env.DEV ? await getCollection('drafts') : [];
  return [
    ...drafts.map((entry) => ({ entry, slug: `draft-${entry.id}`, title: `[draft] ${entry.data.title ?? entry.id}`, date: entry.data.date })),
    ...posts.map((entry) => ({ entry, slug: entry.id, title: entry.data.title, date: entry.data.date })),
  ];
}
