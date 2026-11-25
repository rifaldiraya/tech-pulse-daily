"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[techpulse] Unhandled route error:", error);
  }, [error]);

  return (
    <div className="container-page py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-brand">
          Terjadi kesalahan
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          Halaman ini mengalami kesalahan tak terduga.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Bagian situs lainnya seharusnya masih berfungsi. Coba muat ulang halaman
          ini. Jika masalah berlanjut, data artikel mungkin perlu dibangun ulang.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-xs text-muted">
            Referensi: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Coba lagi
        </button>
      </div>
    </div>
  );
}
