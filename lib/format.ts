/**
 * Small, client-safe formatting helpers. Keep this module free of Node APIs so
 * it can be imported from both Server and Client Components.
 */

import { DEFAULT_LOCALE, INTL_LOCALE, type Locale } from "@/lib/i18n/config";

/** Joins conditional class names. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

const DATE_FORMATTERS = new Map<string, Intl.DateTimeFormat>();

function dateFormatter(lang: Locale, style: "long" | "short"): Intl.DateTimeFormat {
  const key = `${lang}:${style}`;
  let formatter = DATE_FORMATTERS.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(INTL_LOCALE[lang], {
      year: "numeric",
      month: style === "long" ? "long" : "short",
      day: "numeric",
      timeZone: "UTC",
    });
    DATE_FORMATTERS.set(key, formatter);
  }
  return formatter;
}

/**
 * Formats an ISO date string in a fixed timezone, using the formatting
 * conventions of the requested locale rather than the visitor's.
 */
export function formatDate(
  value: string,
  style: "long" | "short" = "long",
  lang: Locale = DEFAULT_LOCALE,
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return dateFormatter(lang, style).format(date);
}

export function formatDateISO(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
}

export function toISODate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().slice(0, 10);
}

/** Removes Markdown syntax so content can be measured or indexed as plain text. */
export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/[*_~`#>|]/g, " ")
    .replace(/^\s*[-+*]\s+/gm, "")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Word-count reading time at ~200 words per minute, with a one minute floor.
 * Code blocks are excluded from the word count.
 */
export function getReadingTime(content: string): number {
  const text = content.replace(/```[\s\S]*?```/g, " ");
  const words = stripMarkdown(text).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function truncate(value: string, length = 160): string {
  if (value.length <= length) return value;
  return `${value.slice(0, length - 1).trimEnd()}…`;
}

/** Reader-friendly byline initials for avatar chips. */
export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
