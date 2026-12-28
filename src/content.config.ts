import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const SHELF_THEMES = [
  'Art & Classics',
  'Science & Philosophy',
  'History & Politics',
  'Literature & Fiction',
  "Children's & Illustrated",
] as const;

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    id: z.string().regex(/^\d{3}$/, 'Catalogue ID must be a 3-digit string such as "001"'),
    title: z.string(),
    subtitle: z.string().optional(),
    author: z.string(),
    year: z.string(),
    spineYear: z.string().optional(),
    editionDetails: z.string(),
    publisher: z.string(),
    theme: z.enum(SHELF_THEMES),
    standout: z.string(),
    shortDescription: z.string(),
    tags: z.array(z.string()).min(1),
    spineColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    spineTextColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    spineHeight: z.enum(['tall', 'medium', 'compact']),
    spineWidth: z.enum(['thin', 'standard', 'thick']),
    spineStyle: z.enum(['cloth', 'gilt', 'paperback', 'modernist']).default('cloth'),
    images: z.array(
      z.object({
        src: z.string(),
        caption: z.string(),
      }),
    ),
    notableFeatures: z.array(z.string()).min(1),
    externalReferences: z.array(
      z.object({
        label: z.string(),
        url: z.string().url(),
      }),
    ),
  }),
});

export const collections = { books };
