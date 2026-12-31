import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

import type { YearMonth } from '~/types';

const yearMonth = z.custom<YearMonth>((value) => typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value));

const experiences = defineCollection({
  loader: file('./src/content/experiences.json'),
  schema: z.object({
    id: z.string(),
    company: z.string(),
    position: z.string(),
    otherPositions: z.array(z.string()).optional(),
    link: z.string(),
    otherLinks: z
      .array(
        z.object({
          name: z.string(),
          href: z.string(),
          icon: z.string().optional(),
        })
      )
      .optional(),
    startDate: yearMonth,
    endDate: z.union([yearMonth, z.literal('Present')]),
    description: z.string(),
    tags: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: file('./src/content/projects.json'),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    builtAt: z.string().optional(),
    image: z.string(),
    imageAlt: z.string(),
    link: z.string(),
    otherLinks: z.array(z.object({ name: z.string(), href: z.string() })).optional(),
    description: z.string(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { experiences, projects };
