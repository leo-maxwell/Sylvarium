export const routeLocales = ["en-au", "zh-hans"] as const;

export type RouteLocale = (typeof routeLocales)[number];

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

export const defaultRouteLocale: RouteLocale = "en-au";

export const localeLabels = {
  "en-au": "English (AU)",
  "zh-hans": "中文 (简体)",
} as const satisfies Record<RouteLocale, string>;

export const localeSiteName = {
  "en-au": "Sylvarium",
  "zh-hans": "青枝录",
} as const satisfies Record<RouteLocale, string>;

export const localeHtmlLang = {
  "en-au": "en-AU",
  "zh-hans": "zh-Hans",
} as const satisfies Record<RouteLocale, string>;

export const localeISOCodes = {
  "en-au": "en_AU",
  "zh-hans": "zh_CN",
} as const satisfies Record<RouteLocale, string>;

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
} as const satisfies Record<RouteLocale, string>

export const localeSiteDescription = {
  "en-au": "Sylvarium, personal blog of Leo Maxwell",
  "zh-hans": "青枝录，Leo Maxwell 的个人博客",
} as const satisfies Record<RouteLocale, string>;
