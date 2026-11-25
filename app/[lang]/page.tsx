import type { Metadata } from "next";
import { HomeArchive } from "@/components/HomeArchive";
import { readLocaleParam } from "@/lib/i18n/params";
import { buildAlternates } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  return { alternates: buildAlternates(lang) };
}

export default async function HomePage({ params }: PageProps) {
  const lang = await readLocaleParam(params);
  return <HomeArchive lang={lang} page={1} />;
}
