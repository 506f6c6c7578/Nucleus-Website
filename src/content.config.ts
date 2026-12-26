import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const pages = defineCollection({
  loader: glob({ base: "./src/content/pages", pattern: "{fr,en}/*.md" }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string().max(160),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = { pages };
