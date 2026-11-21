// Languages. English pages live at the root (/about/), Arabic pages under /ar/ (/ar/about/).
// Every page exists in both languages at the same path after the prefix.

export type Locale = "en" | "ar";
export const LOCALES: Locale[] = ["en", "ar"];
export const SITE_URL = "https://ealsuite.com";

export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
export const htmlLang = (locale: Locale) => (locale === "ar" ? "ar" : "en-US");
export const ogLocale = (locale: Locale) => (locale === "ar" ? "ar_AE" : "en_US");

/** "/about/" -> "/about/" (en) or "/ar/about/" (ar). Paths start and end with "/". External URLs pass through. */
export function localePath(locale: Locale, path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [p, hash = ""] = path.split("#");
  const base = locale === "ar" ? (p === "/" ? "/ar/" : `/ar${p}`) : p;
  return hash ? `${base}#${hash}` : base;
}

/** "/ar/about/" -> "/about/"; "/about/" -> "/about/". */
export function stripLocale(path: string) {
  if (path === "/ar" || path === "/ar/") return "/";
  return path.startsWith("/ar/") ? path.slice(3) : path;
}

export const localeOf = (path: string): Locale => (path === "/ar" || path.startsWith("/ar/") ? "ar" : "en");
