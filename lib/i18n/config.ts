/**
 * Locale configuration shared by the server (proxy, layouts, route handlers)
 * and the client (language switcher). Keep this module dependency-free so it
 * can be imported anywhere.
 */

export const LOCALES = ["en", "id"] as const;

export type Locale = (typeof LOCALES)[number];

/** Bahasa Indonesia is the default for visitors without a stored preference. */
export const DEFAULT_LOCALE: Locale = "id";

/**
 * Whether an unprefixed URL may follow the browser's `Accept-Language` header.
 * Off, because Indonesian is the house language: every visitor lands on `/id`
 * unless they pick a language with the switcher, which is remembered in the
 * locale cookie.
 */
export const DETECT_BROWSER_LOCALE = false;

/** Cookie that remembers the reader's explicit language choice. */
export const LOCALE_COOKIE = "techpulse-locale";

/** One year, in seconds. */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Native name of each locale, shown in the switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

/** Short label for the compact switcher control. */
export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  en: "EN",
  id: "ID",
};

/** Value for the `lang` attribute on `<html>`. */
export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  id: "id",
};

/** Value for Open Graph `og:locale`. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  id: "id_ID",
};

/** BCP 47 tag used in structured data and RSS feeds. */
export const SCHEMA_LANGUAGE: Record<Locale, string> = {
  en: "en-US",
  id: "id-ID",
};

/** Intl locale used for date formatting. */
export const INTL_LOCALE: Record<Locale, string> = {
  en: "en-US",
  id: "id-ID",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Builds a locale-prefixed, app-relative path.
 * `localePath("id", "/about")` -> `/id/about`; `localePath("id")` -> `/id`.
 */
export function localePath(lang: Locale, pathname = "/"): string {
  const suffix =
    pathname === "/" ? "" : pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `/${lang}${suffix}`;
}

/** Returns the other locale, used for "switch language" affordances. */
export function alternateLocale(lang: Locale): Locale {
  return lang === "en" ? "id" : "en";
}

/**
 * Picks a locale from a cookie value and an `Accept-Language` header.
 * Falls back to the default locale.
 */
export function detectLocale(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
): Locale {
  if (isLocale(cookieValue)) return cookieValue;

  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(",")
      .map((part) => {
        const [tag, ...params] = part.trim().split(";");
        const quality = params
          .map((param) => param.trim())
          .find((param) => param.startsWith("q="));
        return {
          tag: tag.trim().toLowerCase(),
          quality: quality ? Number.parseFloat(quality.slice(2)) : 1,
        };
      })
      .filter((entry) => entry.tag && !Number.isNaN(entry.quality))
      .sort((a, b) => b.quality - a.quality);

    for (const { tag } of ranked) {
      const base = tag.split("-")[0];
      if (isLocale(base)) return base;
    }
  }

  return DEFAULT_LOCALE;
}
