import { defineCollection, z } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    date: z.string(),
    categories: z.array(z.string()),
    tags: z.array(z.string()),
    readingTime: z.string(),
    featured: z.boolean().default(false),
    author: z.string().optional(),
  }),
});

export const collections = {
  posts: postsCollection,
};
