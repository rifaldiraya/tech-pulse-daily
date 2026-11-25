import { DEFAULT_LOCALE, type Locale } from "./config";
import { DICTIONARIES, type Dictionary, type PluralForms } from "./dictionaries";

export * from "./config";
export type {
  AboutCopy,
  ContactCopy,
  Dictionary,
  LegalCopy,
  NavLink,
  PageCopy,
  PluralForms,
  ProseBlock,
} from "./dictionaries";

/** Returns the dictionary for a locale, falling back to the default. */
export function getDictionary(lang: Locale): Dictionary {
  return DICTIONARIES[lang] ?? DICTIONARIES[DEFAULT_LOCALE];
}

/** `plural(3, { one: "story", other: "stories" }, "en")` -> `3 stories`. */
export function plural(count: number, forms: PluralForms, lang: Locale): string {
  const noun = lang === "en" && count !== 1 ? forms.other : forms.one;
  return `${count} ${noun}`;
}

/** `<n> min read` / `<n> menit baca`. */
export function readingTimeLabel(minutes: number, lang: Locale): string {
  return `${minutes} ${getDictionary(lang).common.readMinutes}`;
}

/** `Page 2 of 5` / `Halaman 2 dari 5`. */
export function pageLabel(
  page: number,
  total: number | undefined,
  lang: Locale,
): string {
  const t = getDictionary(lang);
  if (total === undefined) return `${t.common.page} ${page}`;
  return `${t.common.page} ${page} ${t.common.of} ${total}`;
}
