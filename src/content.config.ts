import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** `<language>/<tutorials | guides | developers>/<page>`. */
const docs = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    /** The page's name in lists, when the title is a sentence. */
    short: z.string().optional(),
    description: z.string(),
    order: z.number(),
    art: z.string(),
    /** Shows the ban warning under the title. */
    risk: z.boolean().default(false),
  }),
});

export const collections = { docs };
