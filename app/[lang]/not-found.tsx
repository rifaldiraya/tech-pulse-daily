import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Home, Search } from "lucide-react";
import { lang as readRootLang } from "next/root-params";
import { getAllCategories } from "@/lib/articles";
import { getDictionary, isLocale, LOCALES, localePath, type Locale } from "@/lib/i18n";
import { getSiteMeta } from "@/lib/site";

export const metadata: Metadata = {
  title: "404 — TechPulse",
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  const rootLang = await readRootLang();
  const lang: Locale = isLocale(rootLang) ? rootLang : LOCALES[0];
  const t = getDictionary(lang);
  const meta = getSiteMeta(lang);
  const categories = getAllCategories(lang).slice(0, 6);

  return (
    <div className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-brand">
          {t.notFound.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-ink sm:text-6xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {t.notFound.body}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={localePath(lang)}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            <Home className="size-4" aria-hidden="true" />
            {t.notFound.backHome}
          </Link>
          <Link
            href={localePath(lang, "/search")}
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <Search className="size-4" aria-hidden="true" />
            {t.notFound.searchArchive}
          </Link>
        </div>

        {categories.length > 0 ? (
          <div className="mt-12 border-t border-hairline pt-8">
            <h2 className="inline-flex items-center gap-2 text-sm font-bold text-ink">
              <Compass className="size-4 text-brand" aria-hidden="true" />
              {t.notFound.exploreSections}
            </h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={localePath(lang, `/category/${category.slug}`)}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-brand hover:text-brand"
                  >
                    {category.name}
                    <ArrowRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <p className="mt-10 text-xs text-muted">{meta.name}</p>
      </div>
    </div>
  );
}
