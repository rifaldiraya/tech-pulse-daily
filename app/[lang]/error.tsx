"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { getDictionary, isLocale, DEFAULT_LOCALE } from "@/lib/i18n";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const segment = pathname?.split("/")[1] ?? "";
  const t = getDictionary(isLocale(segment) ? segment : DEFAULT_LOCALE);

  useEffect(() => {
    console.error("[techpulse] Unhandled route error:", error);
  }, [error]);

  return (
    <div className="container-page py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-brand">
          {t.error.title}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          {t.error.body}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">{t.error.detail}</p>
        {error.digest ? (
          <p className="mt-3 font-mono text-xs text-muted">
            {t.error.reference} {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {t.error.retry}
        </button>
      </div>
    </div>
  );
}
