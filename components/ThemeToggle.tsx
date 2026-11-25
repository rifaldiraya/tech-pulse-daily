"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "techpulse-theme";

export function ThemeToggle({ lang }: { lang: Locale }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { toLight, toDark } = getDictionary(lang).language;
  const label = isDark ? toLight : toDark;

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Private browsing modes may block storage; the class still applies.
    }
    setIsDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={mounted ? isDark : undefined}
      title={label}
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-ink"
    >
      {mounted && isDark ? (
        <Sun className="size-[1.15rem]" aria-hidden="true" />
      ) : (
        <Moon className="size-[1.15rem]" aria-hidden="true" />
      )}
    </button>
  );
}
