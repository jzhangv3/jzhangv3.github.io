// import { writeFileSync } from 'node:fs';

import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

import type { YearMonth } from '~/types';

const yearMonth = z.custom<YearMonth>((v) => typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(v));
const endDate = z.union([yearMonth, z.literal('Present')]);
const link = z.object({ name: z.string(), href: z.string() });

function defineFileCollection<T extends z.ZodType>(path: string, schema: T) {
  return defineCollection({
    schema,
    loader: file(path),
  });
}

export const collections = {
  experiences: defineFileCollection(
    './src/content/experiences.json',
    z.object({
      id: z.string(),
      company: z.string(),
      position: z.string(),
      otherPositions: z.array(z.string()).optional(),
      link: z.string(),
      otherLinks: z.array(link.extend({ icon: z.string().optional() })).optional(),
      startDate: yearMonth,
      endDate,
      description: z.string(),
      tags: z.array(z.string()).optional(),
    })
  ),
  projects: defineFileCollection(
    './src/content/projects.json',
    z.object({
      id: z.string(),
      title: z.string(),
      endDate,
      builtAt: z.string().optional(),
      image: z.string(),
      imageAlt: z.string(),
      link: z.string(),
      otherLinks: z.array(link.extend({ icon: z.string().optional() })).optional(),
      description: z.string(),
      tags: z.array(z.string()).optional(),
    })
  ),
};
