import type { Metadata } from "next";
import { CategoryArchive } from "@/components/CategoryArchive";
import { getAllCategories } from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/categories";
import { readLocaleParam } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";
import { getSiteMeta } from "@/lib/site";

export const dynamicParams = false;

interface CategoryPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  const category = getCategoryBySlug(slug, lang);
  const meta = getSiteMeta(lang);

  if (!category) {
    return {
      title: getDictionary(lang).common.notFoundTitle,
      robots: { index: false, follow: false },
    };
  }

  const path = `/category/${category.slug}`;
  const alternates = buildAlternates(lang, path);

  return {
    title: category.name,
    description: category.description,
    alternates,
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title: `${category.name} — ${meta.name}`,
      description: category.description,
      locale: meta.locale,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: category.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} — ${meta.name}`,
      description: category.description,
      images: ["/og.png"],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { lang: rawLang, slug } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  return <CategoryArchive lang={lang} slug={slug} page={1} />;
}
