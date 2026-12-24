import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ICON_NAMES } from './og-icons';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // draft: true -> vidljivo samo u Netlify pregledu (deploy preview), ne na pravoj stranici
    draft: z.boolean().default(false),
    // ikona na slici za dijeljenje: termometar | kuca | ciklus | radijator | deltat | zid | spremnik | masa | presjek | takt
    icon: z.enum(ICON_NAMES).default('termometar'),
  }),
});

export const collections = { posts };
