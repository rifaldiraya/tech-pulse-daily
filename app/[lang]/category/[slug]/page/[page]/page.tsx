import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CATEGORY_PER_PAGE,
  CategoryArchive,
} from "@/components/CategoryArchive";
import { getAllCategories, getArticlesByCategory } from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/categories";
import { DEFAULT_LOCALE, pageLabel, type Locale } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
import { getSiteMeta } from "@/lib/site";
import { parsePageParam } from "@/lib/utils";

export const dynamicParams = false;

interface CategoryPageProps {
  params: Promise<{ lang: string; slug: string; page: string }>;
}

function pageCount(slug: string, lang: Locale): number {
  return Math.max(1, Math.ceil(getArticlesByCategory(slug, lang).length / CATEGORY_PER_PAGE));
}

export function generateStaticParams() {
  return getAllCategories().flatMap((category) => {
    const pages = pageCount(category.slug, DEFAULT_LOCALE);
    return Array.from({ length: Math.max(0, pages - 1) }, (_, index) => ({
      slug: category.slug,
      page: String(index + 2),
    }));
  });
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { lang: rawLang, slug, page: rawPage } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  const category = getCategoryBySlug(slug, lang);
  const page = parsePageParam(rawPage);
  const meta = getSiteMeta(lang);
  const total = pageCount(slug, lang);

  if (!category || page < 2 || page > total) {
    return {
      title: getDictionary(lang).common.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }

  const path = `/category/${category.slug}/page/${page}`;
  const alternates = buildAlternates(lang, path);
  const title = `${category.name} — ${pageLabel(page, total, lang)}`;

  return {
    title,
    description: `${pageLabel(page, total, lang)}. ${category.description}`,
    alternates,
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title: `${title} — ${meta.name}`,
      description: category.description,
      locale: meta.locale,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: category.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${meta.name}`,
      description: category.description,
      images: ["/og.png"],
    },
  };
}

export default async function CategoryArchivePage({ params }: CategoryPageProps) {
  const { lang: rawLang, slug, page: rawPage } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  const page = parsePageParam(rawPage);

  if (!getCategoryBySlug(slug, lang) || page < 2 || page > pageCount(slug, lang)) {
    notFound();
  }

  return <CategoryArchive lang={lang} slug={slug} page={page} />;
}
