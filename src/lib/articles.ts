import { getCollection, type CollectionEntry, getEntry, render } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import type { RouteLocale } from "@/i18n/locales";
import { getCategory, getTags } from "./metadata";

export async function getPublishedArticles(locale: RouteLocale): Promise<LocalizedArticle[]> {
  const now = new Date();

  const ready_articles = await getCollection("articles", ({ data }) => { return !data.draft && data.pubDatetime <= now });
  const localized_articles = await Promise.all(ready_articles.map(article => localizeArticle(article, locale)));

  return localized_articles.sort(
    (a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime() || a.slug.localeCompare(b.slug)
  );
}

// in case the article slug does not follow the rules
export function getArticleUrl(slug: string, locale: RouteLocale) {
  const path = slug
    .split("/")
    .map(segment => encodeURIComponent(segment))
    .join("/");

  return getRelativeLocaleUrl(locale, `articles/${path}/`);
}

// localized article interface, for components to consume
export interface LocalizedArticle {
  locale: RouteLocale,
  slug: string,
  title: string,
  subtitle: string,
  category: string,
  tags: string[],
  pubDatetime: Date,
  modDatetime?: Date,
  cover?: ImageMetadata,
}

async function getTranslation(slug: string, locale: RouteLocale): Promise<CollectionEntry<"translations">> {
  const translation_id = `${slug}/${locale}`;
  const translation = await getEntry("translations", translation_id);
  if (translation === undefined) throw Error(`article: localization failed for ${translation_id}`);
  return translation;
}

async function localizeArticle(article: CollectionEntry<"articles">, locale: RouteLocale): Promise<LocalizedArticle> {
  const translation = await getTranslation(article.id, locale);
  return {
    locale: locale,
    slug: article.id,
    title: translation.data.title,
    subtitle: translation.data.subtitle,
    category: await getCategory(locale, article.data.category),
    tags: await getTags(locale, article.data.tags),
    pubDatetime: article.data.pubDatetime,
    modDatetime: article.data.modDatetime,
    cover: article.data.cover,
  }
}

export async function getArticleContent(slug: string, locale: RouteLocale) {
  const { Content } = await render(await getTranslation(slug, locale));
  return Content;
}
