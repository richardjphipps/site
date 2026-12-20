import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  caseStudies: defineCollection({
    loader: glob({
      base: './src/content/case-studies',
      pattern: '**/*.{md,mdx}',
    }),
    schema: ({ image }) =>
      z.object({
        metaTitle: z.string(),
        metaDescription: z.string(),
        metaKeywords: z.array(z.string()),
        /** title to be rendered visually in page - not `<title>` */
        title: z.string(),
        /** description to be rendered visually in page - not `<meta>` */
        description: z.string(),
        /** Astro Image, just a relative URL in frontmatter e.g. `thumb: '../../assets/images/nthuse/marketing.png'` */
        thumb: image(),
        /** work-in-progress case studies default to false, so they don't appear in the site */
        isPublished: z.boolean().default(false),
        /** order in any lists */
        priority: z.int().default(9999),
        skills: z.array(z.string()).optional(),
      }),
  }),

  blog: defineCollection({
    loader: glob({
      base: './src/content/blog',
      pattern: '**/*.{md,mdx}',
    }),
    schema: ({ image }) =>
      z.object({
        metaTitle: z.string(),
        metaDescription: z.string(),
        metaKeywords: z.array(z.string()),
        /** title to be rendered visually in page - not `<title>` */
        title: z.string(),
        /** description to be rendered visually in page - not `<meta>` */
        description: z.string().optional(),
        /** Astro Image, just a relative URL in frontmatter e.g. `thumb: '../../assets/images/nthuse/marketing.png'` */
        thumb: image().optional(),
        /** work-in-progress case studies default to false, so they don't appear in the site */
        isPublished: z.boolean().default(false),
        /** order in any lists */
        priority: z.int().default(9999),
      }),
  }),
};
