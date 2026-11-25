import { notFound } from "next/navigation";

/**
 * Locale-aware catch-all: unknown paths inside `/en` or `/id` render the
 * localized `not-found` UI instead of the bilingual global fallback.
 */
export default function CatchAllPage() {
  notFound();
}
