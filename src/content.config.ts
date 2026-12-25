import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categories } from "./data/categories";

const articles = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/articles", retainBody: true }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      category: z.enum(categories),
      published: z.boolean().default(false),
      date: z.coerce.date().optional(),
      image: z.string().optional(),
    })
    .refine((data) => !data.published || data.date, "Published articles require a publication date."),
});
export const collections = { articles };
