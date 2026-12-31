import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.string(),
      // studio = made at Algorocks, solo = own games, tools = web and open source
      group: z.enum(['studio', 'solo', 'tools']),
      date: z.coerce.date(),
      tech: z.array(z.string()),
      platforms: z.array(z.string()).default([]),
      image: image().optional(),
      icon: image().optional(),
      gallery: z.array(image()).default([]),
      summary: z.string().optional(),
      role: z.string().optional(),
      award: z.string().optional(),
      stats: z.string().optional(),
      trailer: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

const blog = defineCollection({
  loader: md('blog'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
    }),
});

const reviews = defineCollection({
  loader: md('reviews'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      creator: z.string(),
      date: z.coerce.date(),
      released: z.coerce.date(),
      rating: z.number().min(0).max(10),
      category: z.enum(['book', 'game', 'movie']),
      image: image(),
    }),
});

export const collections = { projects, blog, reviews };
