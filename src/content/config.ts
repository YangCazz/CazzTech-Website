import { defineCollection, z } from 'astro:content';

const products = defineCollection({
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Medical AI', 'Platform', 'Tools']),
    status: z.enum(['available', 'development', 'planned']),
    github: z.string().url(),
    order: z.number().default(10),
    techStack: z.array(z.string()).default([]),
  }),
});

export const collections = { products };
