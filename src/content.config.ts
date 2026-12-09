import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    category: z.enum(['Diseño web', 'SEO local', 'QR y NFC']),
    readingTime: z.string(),
    summary: z.string(),
    relatedService: z.object({
      href: z.string(),
      label: z.string(),
      eyebrow: z.string(),
      title: z.string(),
      text: z.string(),
    }),
  }),
});

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: z.object({
    title: z.string(),
    breadcrumbLabel: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    eyebrow: z.string(),
    headline: z.string(),
    headlineAccent: z.string(),
    intro: z.string(),
    productId: z.string(),
    format: z.enum(['card', 'stand', 'chip', 'qr-card', 'sticker', 'reviews']),
    illustrationNote: z.string(),
    highlightsHeadingLead: z.string(),
    highlightsHeadingAccent: z.string(),
    idealFor: z.array(z.string()),
    highlights: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
      }),
    ),
    specs: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    ),
    steps: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
      }),
    ),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    relatedLinks: z.array(
      z.object({
        href: z.string(),
        label: z.string(),
      }),
    ),
    contactLead: z.string(),
    contactAccent: z.string(),
    contactIntro: z.string(),
  }),
});

export const collections = { blog, productos };
