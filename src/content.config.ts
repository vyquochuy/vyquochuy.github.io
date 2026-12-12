import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PROJECT_STATUSES = ['completed', 'in-progress', 'planned'] as const;
export const PROJECT_CATEGORIES = [
  'Backend',
  'AI / Engineering',
  'Security',
  'Data / Tools',
] as const;

export const WRITING_CATEGORIES = [
  'Engineering Notes',
  'AI & Experiments',
  'Security Journal',
  'Lessons Learned',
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
    videoDemoUrl: z.string().url().optional(),
    caseStudy: z.union([z.boolean(), z.string().url()]).optional(),
    relatedArticles: z.array(z.string().min(1)).optional(),
    sample: z.boolean().optional(),
    order: z.number().int().nonnegative(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(WRITING_CATEGORIES),
    tags: z.array(z.string().min(1)).min(1),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    relatedProjects: z.array(z.string().min(1)).optional(),
    coverImage: z
      .object({
        src: z.string().min(1),
        alt: z.string().min(1),
      })
      .optional(),
    author: z.string().min(1).default('Vy Quoc Huy'),
    sample: z.boolean().optional(),
    references: z
      .array(
        z.object({
          title: z.string().min(1),
          url: z.string().url(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  projects,
  writing,
};
