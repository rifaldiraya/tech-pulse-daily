import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** Reads and validates the `[lang]` route segment, 404ing on unknown locales. */
export async function readLocaleParam(
  params: Promise<{ lang: string }>,
): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
