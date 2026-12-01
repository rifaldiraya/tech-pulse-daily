import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n/config";
import { SITE, absoluteUrl, getSiteMeta, getSiteUrl } from "@/lib/site";
import type { Article, ArticleSummary } from "@/types/article";

interface BreadcrumbItem {
  name: string;
  path: string;
}

export type JsonLd = Record<string, unknown>;

/**
 * Canonical URL for a locale plus `hreflang` alternates for every other locale,
 * so search engines can group the translated pages.
 */
export function buildAlternates(lang: Locale, path = "/") {
  return {
    canonical: localePath(lang, path),
    languages: {
      en: localePath("en", path),
      id: localePath("id", path),
      "x-default": localePath(DEFAULT_LOCALE, path),
    },
  };
}

function publisher() {
  const url = getSiteUrl();
  return {
    "@type": "Organization",
    name: SITE.name,
    url,
    logo: {
      "@type": "ImageObject",
      url: `${url}/icon.svg`,
      width: 512,
      height: 512,
    },
  };
}

/**
 * The house byline is the editorial desk, which search engines should read as an
 * Organization tied to the real "about" page; outside contributors stay Persons
 * that name the publication they write for.
 */
function authorEntity(authorName: string, lang: Locale): JsonLd {
  const siteUrl = getSiteUrl();
  const sameAs = SITE.social
    .map((item) => item.href)
    .filter((href) => /^https?:\/\//i.test(href));

  if (authorName.trim().toLowerCase() === SITE.author.toLowerCase()) {
    return {
      "@type": "Organization",
      name: authorName,
      url: absoluteUrl(localePath(lang, "/about")),
      sameAs,
    };
  }

  return {
    "@type": "Person",
    name: authorName,
    worksFor: { "@type": "Organization", name: SITE.name, url: siteUrl },
  };
}

export function buildWebsiteJsonLd(lang: Locale = DEFAULT_LOCALE): JsonLd {
  const meta = getSiteMeta(lang);
  const url = absoluteUrl(localePath(lang));
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: meta.name,
    alternateName: meta.title,
    url,
    description: meta.description,
    inLanguage: meta.language,
    publisher: publisher(),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildArticleJsonLd(
  article: Article | ArticleSummary,
  lang: Locale = DEFAULT_LOCALE,
): JsonLd {
  const url = absoluteUrl(localePath(lang, `/articles/${article.slug}`));
  const image = absoluteUrl(article.coverImage);

  return {
    "@context": "https://schema.org",
    "@type": article.schemaType === "NewsArticle" ? "NewsArticle" : "Article",
    headline: article.title,
    description: article.description,
    image: [
      {
        "@type": "ImageObject",
        url: image,
        width: 1200,
        height: 750,
        caption: article.coverImageAlt,
      },
    ],
    datePublished: new Date(article.publishedAt).toISOString(),
    dateModified: new Date(article.updatedAt || article.publishedAt).toISOString(),
    author: authorEntity(article.author, lang),
    publisher: publisher(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    inLanguage: getSiteMeta(lang).language,
    isAccessibleForFree: true,
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildCollectionJsonLd(
  name: string,
  description: string,
  path: string,
  articles: ArticleSummary[],
  lang: Locale = DEFAULT_LOCALE,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE.name,
      url: getSiteUrl(),
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(localePath(lang, `/articles/${article.slug}`)),
        name: article.title,
      })),
    },
  };
}

/** Serializes JSON-LD safely for inline script tags. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
