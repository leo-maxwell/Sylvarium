import type { RouteLocale } from "@/i18n/locales";
import { getEntry } from "astro:content";

export async function getTag(locale: RouteLocale, key: string): Promise<string> {
  const entry = await getEntry("tags", key);
  if (entry === undefined) throw Error(`metadata: unknown tag key ${key}`);
  return entry.data[locale];
}

export function getTags(locale: RouteLocale, keys: string[]): Promise<string[]> {
  return Promise.all(keys.map(key => getTag(locale, key)));
}

export async function getCategory(locale: RouteLocale, key: string): Promise<string> {
  const entry = await getEntry("categories", key);
  if (entry === undefined) throw Error(`metadata: unknown category key ${key}`);
  return entry.data[locale];
}
