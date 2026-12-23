import { localeTimezones, type RouteLocale, htmlLangByRouteLocale } from "@/i18n/locales";

export function formatDate(date: Date, locale: RouteLocale): string {
  return Intl.DateTimeFormat(htmlLangByRouteLocale[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: localeTimezones[locale],
  }).format(date)
}
