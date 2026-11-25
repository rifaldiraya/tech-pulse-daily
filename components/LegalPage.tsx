import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProseBlocks } from "@/components/ProseBlocks";
import { localePath, type LegalCopy, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

interface LegalPageProps {
  lang: Locale;
  href: string;
  copy: LegalCopy;
  /** Replaces the `{newsletter}` token inside the summary paragraph. */
  newsletterSentence: string;
}

export function LegalPage({ lang, href, copy, newsletterSentence }: LegalPageProps) {
  const t = getDictionary(lang);
  const blocks = copy.blocks.map((block) => {
    if (block.kind !== "p") return block;
    return {
      ...block,
      text: block.text.replace("{newsletter}", newsletterSentence),
    };
  });

  return (
    <>
      <PageHeader
        lang={lang}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        breadcrumbs={[
          { name: t.nav.home, href: "/" },
          { name: copy.eyebrow, href },
        ]}
        meta={copy.meta}
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <aside className="mb-10 rounded-xl border border-brand/25 bg-brand/5 p-5">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">{copy.asideLead}</strong>{" "}
                {copy.asideBody}
              </span>
            </p>
          </aside>

          <div className="article-prose">
            <ProseBlocks blocks={blocks} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-8">
            <Link
              href={localePath(lang, copy.ctaPrimary.href)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copy.ctaPrimary.label}
            </Link>
            <Link
              href={localePath(lang, copy.ctaSecondary.href)}
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copy.ctaSecondary.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
