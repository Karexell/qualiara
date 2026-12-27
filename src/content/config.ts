import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Curated external, open-access papers (arXiv, Stanford HAI, Nature, …).
 * QUAL-ID format: R-I, R-II, R-III, …
 */
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    affiliations: z.array(z.string()),
    publishedDate: z.coerce.date(),
    source: z.string(),
    doi: z.string().optional(),
    sourceUrl: z.string().url(),
    qualId: z.string().regex(/^R-[IVXLCDM]+$/),
    tags: z.array(z.string()).default([]),
    abstract: z.string(),
    qualiarasTake: z.string(),
    featured: z.boolean().default(false),
  }),
});

/**
 * Original internal essays published under the Qualiara institutional identity.
 * QUAL-ID format: E-I, E-II, E-III, …
 */
const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Editorial', 'Thought Experiment', 'Topic Primer']),
    publishedDate: z.coerce.date(),
    qualId: z.string().regex(/^E-[IVXLCDM]+$/),
    excerpt: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { papers, essays };
