import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getDictionary } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { NEWSLETTER } from "@/lib/newsletter";
import { buildAlternates } from "@/lib/seo";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);

  return {
    title: t.pages.terms.title,
    description: t.pages.terms.description,
    alternates: buildAlternates(lang, "/terms"),
  };
}

export default async function TermsPage({ params }: Params) {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);

  return (
    <LegalPage
      lang={lang}
      href="/terms"
      copy={t.pages.terms}
      newsletterSentence={
        NEWSLETTER.enabled
          ? t.newsletter.policyConnected
          : t.newsletter.policyDisabled
      }
    />
  );
}
