import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Layers, PenLine, ShieldCheck } from "lucide-react";
import { Newsletter } from "@/components/Newsletter";
import { PageHeader } from "@/components/PageHeader";
import { ProseBlocks } from "@/components/ProseBlocks";
import { getHomeSections } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { buildAlternates } from "@/lib/seo";
import { NEWSLETTER } from "@/lib/newsletter";

type Params = { params: Promise<{ lang: string }> };

const STANDARD_ICONS = [PenLine, ShieldCheck, Layers];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);

  return {
    title: t.pages.about.eyebrow,
    description: t.pages.about.description,
    alternates: buildAlternates(lang, "/about"),
  };
}

export default async function AboutPage({ params }: Params) {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);
  const copy = t.pages.about;
  const sections = getHomeSections(lang);

  return (
    <>
      <PageHeader
        lang={lang}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        breadcrumbs={[
          { name: t.nav.home, href: "/" },
          { name: copy.eyebrow, href: "/about" },
        ]}
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="article-prose">
            <p className="text-xl leading-relaxed text-ink">{copy.intro}</p>
          </div>

          <div className="article-prose">
            <ProseBlocks blocks={copy.blocks} />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.title}
                href={section.href}
                className="group flex flex-col rounded-xl border border-hairline bg-canvas p-5 transition-colors hover:border-brand"
              >
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand">
                  {copy.sectionsLabel}
                </span>
                <span className="mt-2 text-base font-bold text-ink transition-colors group-hover:text-brand">
                  {section.title}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {section.description}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                  {copy.sectionsCta}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <section aria-labelledby="standards-heading" className="mt-14">
            <p className="eyebrow">{copy.standardsEyebrow}</p>
            <h2
              id="standards-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl"
            >
              {copy.standardsTitle}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {copy.standards.map((standard, index) => {
                const Icon = STANDARD_ICONS[index] ?? PenLine;
                return (
                  <div
                    key={standard.title}
                    className="rounded-xl border border-hairline bg-subtle p-5"
                  >
                    <Icon className="size-5 text-brand" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-bold text-ink">
                      {standard.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {standard.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <aside className="mt-12 rounded-2xl border border-brand/25 bg-brand/5 p-6 sm:p-7">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-ink">
              <Info className="size-4 text-brand" aria-hidden="true" />
              {copy.asideTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {copy.asideBody}{" "}
              {NEWSLETTER.enabled
                ? t.newsletter.note
                : t.newsletter.noteDisconnected}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {copy.asideBodyMuted}
            </p>
          </aside>

          <div className="article-prose mt-12">
            <h2>{copy.buildTitle}</h2>
            <ProseBlocks blocks={copy.buildBlocks} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/${lang}/search`}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              {copy.ctaArchive}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copy.ctaContact}
            </Link>
          </div>
        </div>

        <Newsletter lang={lang} />
      </div>
    </>
  );
}
