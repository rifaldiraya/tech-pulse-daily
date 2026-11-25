"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Globe } from "lucide-react";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_LABELS,
  LOCALE_SHORT_LABELS,
  localePath,
  type Locale,
} from "@/lib/i18n/config";
import { cn } from "@/lib/format";

interface LanguageSwitcherProps {
  lang: Locale;
  /** `compact` renders an icon button for the header cluster; `menu` fills the mobile sheet. */
  variant?: "compact" | "menu";
  label: string;
  switchToLabel: string;
  currentLabel: string;
}

function rememberLocale(next: Locale) {
  try {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
  } catch {
    // Cookies can be blocked; the URL alone still carries the locale.
  }
}

export function LanguageSwitcher({
  lang,
  variant = "compact",
  label,
  switchToLabel,
  currentLabel,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  /** Swaps the leading locale segment, keeping the reader on the same page. */
  function switchTo(next: Locale) {
    if (next === lang) {
      setOpen(false);
      return;
    }

    rememberLocale(next);
    setOpen(false);

    const segments = pathname.split("/");
    const target = segments[1] === lang ? [next, ...segments.slice(2)].join("/") : null;
    router.push(target ? `/${target}` : localePath(next));
    router.refresh();
  }

  if (variant === "menu") {
    return (
      <div>
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-muted">
          {label}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1">
          {LOCALES.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => switchTo(locale)}
              aria-current={locale === lang ? "true" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                locale === lang
                  ? "bg-subtle text-brand"
                  : "text-muted hover:bg-subtle hover:text-ink",
              )}
            >
              {LOCALE_LABELS[locale]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${switchToLabel} (${currentLabel}: ${LOCALE_LABELS[lang]})`}
        title={switchToLabel}
        className={cn(
          "inline-flex h-9 items-center gap-1 rounded-full px-2 text-muted transition-colors hover:bg-subtle hover:text-ink",
          open && "bg-subtle text-ink",
        )}
      >
        <Globe className="size-[1.05rem]" aria-hidden="true" />
        <span className="text-[0.6875rem] font-bold tracking-[0.04em]">
          {LOCALE_SHORT_LABELS[lang]}
        </span>
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-hairline bg-card p-1.5 shadow-xl shadow-navy/10">
          {LOCALES.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => switchTo(locale)}
              aria-current={locale === lang ? "true" : undefined}
              className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[0.8125rem] font-medium text-ink transition-colors hover:bg-subtle"
            >
              {LOCALE_LABELS[locale]}
              {locale === lang ? (
                <Check className="size-4 text-brand" aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
