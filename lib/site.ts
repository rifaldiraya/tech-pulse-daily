import {
  HTML_LANG,
  OG_LOCALE,
  SCHEMA_LANGUAGE,
  getDictionary,
  localePath,
  type Locale,
} from "./i18n";

/** Locale-independent identity of the publication. */
export const SITE = {
  name: "TechPulse",
  author: "TechPulse Admin",
  email: "editorial@techpulse.example",
  social: [
    { label: "X", href: "https://x.com/techpulse", handle: "@techpulse" },
    { label: "GitHub", href: "https://github.com/techpulse" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/techpulse" },
  ],
} as const;

export interface SiteMeta {
  name: string;
  title: string;
  description: string;
  tagline: string;
  keywords: string[];
  /** Open Graph locale, e.g. `en_US`. */
  locale: string;
  /** BCP 47 tag for structured data and feeds, e.g. `en-US`. */
  language: string;
  /** Value for the `lang` attribute on `<html>`. */
  htmlLang: string;
}

/** Localized metadata for a single locale. */
export function getSiteMeta(lang: Locale): SiteMeta {
  const { meta } = getDictionary(lang);
  return {
    name: SITE.name,
    title: meta.title,
    description: meta.description,
    tagline: meta.tagline,
    keywords: meta.keywords,
    locale: OG_LOCALE[lang],
    language: SCHEMA_LANGUAGE[lang],
    htmlLang: HTML_LANG[lang],
  };
}

/** Social links plus the locale-specific RSS feed. */
export function getSocialLinks(lang: Locale) {
  return [
    ...SITE.social,
    { label: "RSS", href: localePath(lang, "/feed.xml") },
  ];
}

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    "http://localhost:3000";

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export function absoluteUrl(pathname = "/"): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${getSiteUrl()}${path === "/" ? "" : path}`;
}
