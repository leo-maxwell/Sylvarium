import { localeTimezones, type RouteLocale, localeHtmlLang } from "@/i18n/locales";

export function formatDate(date: Date, locale: RouteLocale): string {
  return Intl.DateTimeFormat(localeHtmlLang[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: localeTimezones[locale],
  }).format(date)
}
