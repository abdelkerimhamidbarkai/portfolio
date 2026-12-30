import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Les contenus sont rangés par langue dans des sous-dossiers :
 *   src/content/projects/fr/<slug>.mdx  → id "fr/<slug>"
 *   src/content/projects/en/<slug>.mdx  → id "en/<slug>"
 * Le slug reste identique dans les deux langues pour simplifier la bascule FR/EN.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    year: z.string(),
    tools: z.array(z.string()),
    /** Clé média : public/media/<cover>.mp4 / .webm / -poster.jpg */
    cover: z.string(),
    repo: z.string().nullable().default(null),
    live: z.string().nullable().default(null),
    featured: z.boolean().default(true),
    order: z.number().default(0),
    highlights: z.array(z.string()).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Format ISO : "2026-11-28" */
    date: z.string(),
    tags: z.array(z.string()).default([]),
    /** Clé média : public/media/<cover>.mp4 / .webm / -poster.jpg */
    cover: z.string(),
  }),
});

export const collections = { projects, blog };
