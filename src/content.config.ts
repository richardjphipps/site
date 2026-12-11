import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  caseStudies: defineCollection({
    // Load Markdown files in the src/content/case-studies directory.
    loader: glob({
      base: './src/content/case-studies',
      pattern: '**/*.{md,mdx}',
    }),
    schema: z.object({
      metaTitle: z.string(),
      metaDescription: z.string(),
      title: z.string(),
      description: z.string(),
      isPublished: z.boolean().default(false),
      priority: z.int().default(9999),
      keywords: z.array(z.string()),
    }),
  }),
};
