import Link from "next/link";
import type { ReactNode } from "react";
import type { ProseBlock } from "@/lib/i18n";

const INLINE_PATTERN = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;

/**
 * Renders a restricted subset of inline markup used by the dictionary copy:
 * `[label](href)` links, `` `code` `` spans, and `**bold**` runs.
 */
function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_PATTERN).map((token, index) => {
    if (!token) return null;

    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link
            key={index}
            href={href}
            className="text-brand underline-offset-2 hover:underline"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={index}
          href={href}
          className="text-brand underline-offset-2 hover:underline"
          rel="noopener noreferrer"
          target="_blank"
        >
          {label}
        </a>
      );
    }

    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code key={index} className="font-mono text-xs">
          {token.slice(1, -1)}
        </code>
      );
    }

    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    }

    return token;
  });
}

/** Inline-only rendering for copy that lives outside a prose container. */
export function InlineText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

export function ProseBlocks({ blocks }: { blocks: ProseBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === "h2") {
          return <h2 key={index}>{block.text}</h2>;
        }
        if (block.kind === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </>
  );
}
