import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Mail, PenLine, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { InlineText, ProseBlocks } from "@/components/ProseBlocks";
import { getDictionary } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { buildAlternates } from "@/lib/seo";

type Params = { params: Promise<{ lang: string }> };

const CHANNEL_ICONS = [PenLine, ShieldCheck, Mail];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);

  return {
    title: t.pages.contact.eyebrow,
    description: t.pages.contact.description,
    alternates: buildAlternates(lang, "/contact"),
  };
}

export default async function ContactPage({ params }: Params) {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);
  const copy = t.pages.contact;

  return (
    <>
      <PageHeader
        lang={lang}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        breadcrumbs={[
          { name: t.nav.home, href: "/" },
          { name: copy.eyebrow, href: "/contact" },
        ]}
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <aside className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-ink">
              <Info className="size-4 text-amber-600" aria-hidden="true" />
              {copy.noticeTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <InlineText text={copy.noticeBody} />
            </p>
          </aside>

          <section aria-labelledby="channels-heading" className="mt-10">
            <h2
              id="channels-heading"
              className="text-sm font-bold uppercase tracking-[0.14em] text-ink"
            >
              {copy.channelsHeading}
            </h2>
            <div className="mt-4 divide-y divide-hairline rounded-xl border border-hairline">
              {copy.channels.map((channel, index) => {
                const Icon = CHANNEL_ICONS[index] ?? Mail;
                return (
                  <div
                    key={channel.address}
                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-ink">
                        {channel.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        <InlineText text={channel.body} />
                      </p>
                      <p className="mt-2 font-mono text-xs text-ink">
                        {channel.address}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-hairline px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-muted">
                      {copy.unmonitored}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="article-prose mt-12">
            <ProseBlocks blocks={copy.blocks} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-8">
            <Link
              href={`/${lang}/about`}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copy.ctaAbout}
            </Link>
            <Link
              href={`/${lang}/privacy-policy`}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copy.ctaPrivacy}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
