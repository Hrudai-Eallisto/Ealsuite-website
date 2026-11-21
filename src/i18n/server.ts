// The language of the page being rendered, for server components.
// React's cache() gives each render its own copy, so pages built in parallel never mix languages.
// Every Arabic layout and page calls setLocale("ar") first; English is the default.
import { cache } from "react";
import type { Locale } from "./locales";

const current = cache(() => ({ locale: "en" as Locale }));

export function setLocale(locale: Locale) {
  current().locale = locale;
}

export function getLocale(): Locale {
  return current().locale;
}
