export const routeLocales = ["en-au", "zh-hans"] as const;

export type RouteLocale = (typeof routeLocales)[number];

export const defaultRouteLocale: RouteLocale = "en-au";

export const htmlLangByRouteLocale = {
  "en-au": "en-AU",
  "zh-hans": "zh-Hans",
} as const satisfies Record<RouteLocale, string>;

export function isRouteLocale(
  locale: string | undefined
): locale is RouteLocale {
  return routeLocales.some(routeLocale => routeLocale === locale);
}

export function requireRouteLocale(
  locale: string | undefined
): RouteLocale {
  if (!isRouteLocale(locale)) {
    throw new Error(`Unsupported route locale: ${locale ?? "undefined"}`);
  }

  return locale;
}

export const localeLabels = {
  "en-au": "English (AU)",
  "zh-hans": "中文 (简体)",
} satisfies Record<RouteLocale, string>;

export const localeTimezones = {
  "en-au": "Australia/Adelaide",
  "zh-hans": "Asia/Shanghai",
  // "en-us": "America/Denver",
  // "en-ca": "America/Winnipeg",
  // "es-mx": "America/Mexico_City",
  // "pt-br": "America/Campo_Grande",
  // "es-cl": "America/Santiago",
  // "ru-ru": "Asia/Irkutsk",
  // "mn-mn": "Asia/Ulaanbaatar",
  // "id-id": "Asia/Makassar",
  // "fr-cd": "Africa/Lubumbashi",
  } satisfies Record<RouteLocale, string>
