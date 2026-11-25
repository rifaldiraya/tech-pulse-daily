import type { MetadataRoute } from "next";
import { getAllArticles, getAllCategories } from "@/lib/articles";
import { getCategories } from "@/lib/categories";
import { LOCALES, localePath, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

const STATIC_ROUTES = [
  { path: "/", changeFrequency: "daily" as const, priority: 1 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.5 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.4 },
  {
    path: "/privacy-policy",
    changeFrequency: "yearly" as const,
    priority: 0.3,
  },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

function languageAlternates(path: string) {
  return Object.fromEntries(
    LOCALES.map((lang) => [lang, absoluteUrl(localePath(lang, path))]),
  );
}

/** All article and category paths are shared across locales, so one pass per locale suffices. */
function populateCategorySlugs(lang: Locale): string[] {
  const populated = new Set(getAllCategories(lang).map((item) => item.slug));
  return getCategories(lang)
    .filter((category) => populated.has(category.slug))
    .map((category) => `/category/${category.slug}`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of LOCALES) {
    for (const route of STATIC_ROUTES) {
      entries.push({
        url: absoluteUrl(localePath(lang, route.path)),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages: languageAlternates(route.path) },
      });
    }

    for (const path of populateCategorySlugs(lang)) {
      entries.push({
        url: absoluteUrl(localePath(lang, path)),
        changeFrequency: "weekly",
        priority: 0.7,
        alternates: { languages: languageAlternates(path) },
      });
    }

    for (const article of getAllArticles(lang)) {
      const path = `/articles/${article.slug}`;
      entries.push({
        url: absoluteUrl(localePath(lang, path)),
        lastModified: new Date(article.updatedAt || article.publishedAt),
        changeFrequency: article.schemaType === "NewsArticle" ? "daily" : "monthly",
        priority: 0.8,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  return entries;
}
