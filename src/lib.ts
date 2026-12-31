import type { CollectionEntry } from 'astro:content';

export const formatDate = (d: Date, lang = 'en') =>
  d.toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const newestFirst = <T extends { data: { date: Date } }>(items: T[]) =>
  [...items].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

// Same URL shape as the old Jekyll site: 2020/06/post-name
export const postPath = (post: CollectionEntry<'blog'>) =>
  `${post.data.date.toISOString().slice(0, 7).replace('-', '/')}/${post.id}`;
