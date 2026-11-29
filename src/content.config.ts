import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
const people = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/people" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    funding: z.string().optional(),
    photo: z.string().optional(),
    linkedin: z.url().optional(),
    orcid: z.url().optional(),
    order: z.number().default(10),
  }),
});
export const collections = { people };
