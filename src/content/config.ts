import { defineCollection, z } from 'astro:content';

const products = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['Medical AI', 'Platform', 'Tools', 'Physical']),
    domain: z.enum(['medical', 'platform', 'tools']),
    status: z.enum(['available', 'development', 'planned']),
    github: z.string().url(),
    order: z.number().default(10),
    techStack: z.array(z.string()).default([]),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).default([]),
    relatedSolutions: z.array(z.string()).default([]),
  }),
});

const solutions = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    audience: z.array(z.enum(['hospital', 'investor', 'partner', 'developer'])),
    products: z.array(z.string()),
    problem: z.string(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).default([]),
    heroImage: z.string().optional(),
    order: z.number().default(10),
  }),
});

export const collections = { products, solutions };
