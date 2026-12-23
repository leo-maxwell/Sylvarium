import { defineCollection } from "astro:content";
import { routeLocales } from "./i18n/locales";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

export const ARTICLES_PATH = "src/content/articles"

// category key-value i18n toml
const categories = defineCollection({
  loader: file("src/content/taxonomy/categories.toml"),
  schema: z.record(z.enum(routeLocales), z.string().trim().min(1)),
})

// tag key-value i18n toml
const tags = defineCollection({
  loader: file("src/content/taxonomy/tags.toml"),
  schema: z.record(z.enum(routeLocales), z.string().trim().min(1)),
})

// articles are managed by the metadata handles
const articles = defineCollection({
  loader: glob({ pattern: "*/metadata.toml", base: `./${ARTICLES_PATH}`, generateId: ({ entry }) => entry.split("/")[0] }),
  schema: ({ image }) =>
    z.strictObject({
      category: z.string().trim().min(1),
      tags: z.array(z.string()).default(["others"]),
      cover: image().optional(),
      draft: z.boolean().default(false),
      pubDatetime: z.date(),
      modDatetime: z.date().optional(),
    }),
})

// i18n translations of articles
const translations = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${ARTICLES_PATH}` }),
  schema:
    z.object({
      title: z.string().trim().min(1),
      subtitle: z.string(),
    }),
})

export const collections = { categories, tags, articles, translations };
