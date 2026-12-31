import type { APIContext } from 'astro';
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { newestFirst, postPath } from '../lib';

export async function GET(context: APIContext) {
  return rss({
    title: "Fajar Setya Budi's blog",
    description: 'Posts about Unity and web development, in Indonesian.',
    site: context.site!,
    trailingSlash: false,
    items: newestFirst(await getCollection('blog')).map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      link: `/blog/${postPath(p)}`,
    })),
  });
}
