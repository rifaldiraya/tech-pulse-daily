import { getAllArticles } from "@/lib/articles";
import { LOCALES, localePath, type Locale } from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { absoluteUrl, getSiteMeta } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Static RSS 2.0 feed per locale so readers and aggregators can follow new reporting. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const lang: Locale = await readLocaleParam(params);
  const meta = getSiteMeta(lang);
  const articles = getAllArticles(lang);
  const feedUrl = absoluteUrl(localePath(lang, "/feed.xml"));

  const lastBuildDate = articles[0]
    ? new Date(articles[0].updatedAt || articles[0].publishedAt).toUTCString()
    : new Date(0).toUTCString();

  const items = articles
    .map((article) => {
      const url = absoluteUrl(localePath(lang, `/articles/${article.slug}`));
      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <description>${escapeXml(article.description)}</description>`,
        `      <category>${escapeXml(article.category)}</category>`,
        `      <dc:creator>${escapeXml(article.author)}</dc:creator>`,
        `      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(meta.title)}</title>
    <link>${escapeXml(absoluteUrl(localePath(lang, "/")))}</link>
    <description>${escapeXml(meta.description)}</description>
    <language>${escapeXml(meta.language)}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
