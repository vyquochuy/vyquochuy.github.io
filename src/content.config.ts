import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PROJECT_STATUSES = ['completed', 'in-progress', 'planned'] as const;
export const PROJECT_CATEGORIES = [
  'Backend',
  'AI / Engineering',
  'Security',
  'Data / Tools',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    status: z.enum(PROJECT_STATUSES),
    categories: z.array(z.enum(PROJECT_CATEGORIES)).min(1),
    technologies: z.array(z.string().min(1)).min(1),
    featured: z.boolean().default(false),
    thumbnail: z.string().min(1).optional(),
    thumbnailAlt: z.string().min(1).optional(),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    caseStudy: z.union([z.boolean(), z.string().url()]).optional(),
    relatedArticles: z.array(z.string().min(1)).optional(),
    sample: z.boolean().optional(),
    order: z.number().int().nonnegative(),
  }),
});

export const collections = {
  projects,
};
