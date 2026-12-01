import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { AdSenseScript } from "@/components/AdSenseScript";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
// Disabled while AdSense Auto ads runs: both are page-level overlays that
// conflict with AdSense anchor ads. Re-enable together with the `enabled`
// flags in lib/ads.ts.
// import { PopunderAd } from "@/components/PopunderAd";
// import { SocialBarAd } from "@/components/SocialBarAd";
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALES,
  getDictionary,
  localePath,
  type Locale,
} from "@/lib/i18n";
import { readLocaleParam } from "@/lib/i18n/params";
import { SITE, getSiteMeta, getSiteUrl } from "@/lib/site";
import "../globals.css";

const siteUrl = getSiteUrl();

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface LayoutParams {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const lang = await readLocaleParam(params);
  const meta = getSiteMeta(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: meta.title,
      template: `%s | ${meta.name}`,
    },
    description: meta.description,
    applicationName: meta.name,
    authors: [{ name: SITE.author }],
    creator: SITE.author,
    publisher: meta.name,
    category: "technology",
    keywords: meta.keywords,
    alternates: {
      canonical: localePath(lang),
      languages: {
        en: localePath("en"),
        id: localePath("id"),
        "x-default": localePath(DEFAULT_LOCALE),
      },
      types: {
        "application/rss+xml": localePath(lang, "/feed.xml"),
      },
    },
    openGraph: {
      type: "website",
      locale: meta.locale,
      url: localePath(lang),
      siteName: meta.name,
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${meta.name} — ${meta.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og.png"],
      creator: "@techpulse",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
    },
    other: {
      "content-language": HTML_LANG[lang],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1a" },
  ],
};

const themeScript = `(function(){try{var stored=localStorage.getItem("techpulse-theme");var prefersDark=window.matchMedia("(prefers-color-scheme: dark)").matches;var isDark=stored?stored==="dark":prefersDark;document.documentElement.classList.toggle("dark",isDark);document.documentElement.style.colorScheme=isDark?"dark":"light";}catch(e){}})();`;

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const lang = await readLocaleParam(params);
  const t = getDictionary(lang);

  return (
    <html lang={HTML_LANG[lang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <AdSenseScript />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} min-h-dvh bg-canvas font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {t.common.skipToContent}
        </a>
        <Header lang={lang} />
        <main id="main-content">{children}</main>
        <Footer lang={lang} />
        {/* Adsterra overlays are parked while AdSense Auto ads is enabled.
            Keep the components mounted only after re-enabling them in
            lib/ads.ts — see the notes there.
        <SocialBarAd />
        <PopunderAd />
        */}
      </body>
    </html>
  );
}
