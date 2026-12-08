import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const common = z.object({
  title: z.string(),
  pubDate: z.coerce.date(),
  description: z.string().optional(),
  categories: z.array(z.string()).optional(),
  heroImage: z.string().optional(),
  quiz: z.string().optional(),
  draft: z.boolean().optional(),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: common,
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: common,
});

export const collections = { posts, pages };
