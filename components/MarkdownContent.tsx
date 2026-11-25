import { cn } from "@/lib/format";
import { getDictionary, type Locale } from "@/lib/i18n";

interface MarkdownContentProps {
  html: string;
  lang: Locale;
  className?: string;
}

/**
 * Renders Markdown that was converted to HTML at build time from trusted files
 * in `content/articles`. Raw HTML in Markdown is disabled in the pipeline.
 */
export function MarkdownContent({ html, lang, className }: MarkdownContentProps) {
  if (!html) {
    return (
      <p className="rounded-xl border border-dashed border-hairline bg-subtle p-6 text-sm text-muted">
        {getDictionary(lang).common.noContent}
      </p>
    );
  }

  return (
    <div
      className={cn("article-prose", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
