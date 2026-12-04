import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
export const collections = { projects: defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({ code: z.string(), title: z.string(), date: z.string(), type: z.string(), group: z.enum(['Design','Construction','Laboratory','Study']), software: z.array(z.string()).default([]), status: z.string(), summary: z.string(), role: z.string().optional(), team: z.array(z.string()).default([]), cover: z.string().optional(), featured: z.boolean().default(false), gallery: z.array(z.object({ file: z.string(), title: z.string(), tool: z.string() })).default([]), reports: z.array(z.object({ title: z.string(), file: z.string(), pages: z.number() })).default([]) })
}) };
