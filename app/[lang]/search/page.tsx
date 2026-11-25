import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SearchExperience } from "@/components/SearchExperience";
import { getPopularArticles, getSearchIndex, toSummary } from "@/lib/articles";
import { getDictionary, localePath } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface SearchPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: SearchPageProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  const t = getDictionary(lang).search;

  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: localePath(lang, "/search") },
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ params }: SearchPageProps) {
  const { lang: rawLang } = await params;
  const lang = await readLocaleParam(Promise.resolve({ lang: rawLang }));
  const t = getDictionary(lang).search;
  const home = getDictionary(lang).common.home;
  const documents = getSearchIndex(lang);
  const popular = getPopularArticles(lang, 4).map(toSummary);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: home, path: localePath(lang) },
          { name: t.title, path: localePath(lang, "/search") },
        ])}
      />

      <header className="border-b border-hairline bg-subtle">
        <div className="container-page py-10 sm:py-12">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {t.description}
          </p>
        </div>
      </header>

      <div className="container-page py-10 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <SearchExperience lang={lang} documents={documents} popular={popular} />
          <p className="mt-10 border-t border-hairline pt-5 text-xs leading-relaxed text-muted">
            {t.summary.replace("{count}", String(documents.length))}
          </p>
        </div>
      </div>
    </>
  );
}
