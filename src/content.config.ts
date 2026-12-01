import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),       // last substantive revision, shown as "Updated" (1 Dec 2026)
    summary: z.string(),                       // plain-English one-liner
    category: z.string().default('Explainer'),
    shortLabel: z.string().optional(),   // 1-3 words, shown huge on the social card so it reads at thumbnail size // small label under the card, e.g. Explainer · Note · Analysis
    cover: z.string().optional(),              // /covers/name.svg or .jpg — optional, a styled fallback renders without it
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // 'depth' (Tommy, 7 Nov 2026): one continuous piece for investors, every question answered,
    // question headings listed at the top as "In this piece"
    format: z.enum(['depth']).optional(),
  }),
});


export const collections = { journal };
