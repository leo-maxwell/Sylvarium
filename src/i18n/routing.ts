import { getRelativeLocaleUrl } from "astro:i18n";
import {
  routeLocales,
  localeHtmlLang,
  localeLabels,
  type RouteLocale,
} from "./locales"

// get the same link but in other languages
export function getLanguageLinks(
  pathname: string,
  locale: RouteLocale
) {
  const prefix = getRelativeLocaleUrl(locale, "");

  if (!pathname.startsWith(prefix)) {
    throw new Error(`Unexpected locale path: ${pathname}`)
  }

  const pagePath = pathname.slice(prefix.length);

  return routeLocales.map(locale => ({
    locale,
    label: localeLabels[locale],
    lang: localeHtmlLang[locale],
    href: getRelativeLocaleUrl(locale, pagePath),
  }));
}
