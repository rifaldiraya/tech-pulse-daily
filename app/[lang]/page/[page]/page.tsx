import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeArchive, LATEST_PER_PAGE } from "@/components/HomeArchive";
import { getLatestArticles } from "@/lib/articles";
import { LOCALES, getDictionary, pageLabel, type Locale } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { buildAlternates } from "@/lib/seo";
import { getSiteMeta } from "@/lib/site";
import { parsePageParam } from "@/lib/utils";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ lang: string; page: string }>;
}

function totalPages(lang: Locale): number {
  return Math.max(1, Math.ceil(getLatestArticles(lang).length / LATEST_PER_PAGE));
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    Array.from({ length: Math.max(0, totalPages(lang) - 1) }, (_, index) => ({
      lang,
      page: String(index + 2),
    })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  const requested = parsePageParam((await params).page);
  const pages = totalPages(lang);

  if (requested < 2 || requested > pages) {
    return {
      title: getDictionary(lang).notFound.title,
      robots: { index: false, follow: false },
    };
  }

  const meta = getSiteMeta(lang);
  const path = `/page/${requested}`;
  const title = `${getDictionary(lang).home.latestNews} — ${pageLabel(requested, undefined, lang)}`;
  const description = pageLabel(requested, pages, lang);

  return {
    title,
    description,
    alternates: buildAlternates(lang, path),
    openGraph: {
      type: "website",
      url: path,
      title: `${title} — ${meta.name}`,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: meta.name }],
    },
  };
}

export default async function LatestArchivePage({ params }: PageProps) {
  const lang = await readLocaleParam(params);
  const page = parsePageParam((await params).page);
  if (page < 2 || page > totalPages(lang)) notFound();

  return <HomeArchive lang={lang} page={page} />;
}
