import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET({ site }: APIContext) {
  const posts = (await getCollection('posts')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'hiina.space',
    description: 'hiina.space',
    site: site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      link: `/posts/${p.id}/`,
      // Feed readers need absolute URLs. (.mdx posts have no rendered HTML here, so they get a link only.)
      content: p.rendered?.html.replace(/(src|href)="\/(?!\/)/g, `$1="${site!.origin}/`),
    })),
  });
}
