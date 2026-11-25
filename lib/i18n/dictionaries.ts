import type { Locale } from "./config";

export interface NavLink {
  label: string;
  href: string;
}

/** English needs a distinct plural form; Indonesian does not. */
export interface PluralForms {
  one: string;
  other: string;
}

/** Long-form page copy, rendered by `<ProseBlocks />`. */
export type ProseBlock =
  | { kind: "h2"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] };

export interface PageCopy {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  blocks: ProseBlock[];
}

export interface AboutCopy extends PageCopy {
  intro: string;
  sectionsLabel: string;
  sectionsCta: string;
  standardsEyebrow: string;
  standardsTitle: string;
  standards: { title: string; body: string }[];
  asideTitle: string;
  asideBody: string;
  asideBodyMuted: string;
  ctaArchive: string;
  ctaContact: string;
  buildTitle: string;
  buildBlocks: ProseBlock[];
}

export interface ContactCopy extends PageCopy {
  noticeTitle: string;
  noticeBody: string;
  channelsHeading: string;
  channels: { title: string; address: string; body: string }[];
  unmonitored: string;
  ctaAbout: string;
  ctaPrivacy: string;
}

export interface LegalCopy extends PageCopy {
  asideLead: string;
  asideBody: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    tagline: string;
    keywords: string[];
  };
  nav: {
    home: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    sections: string;
    search: string;
    mainNav: string;
    mobileNav: string;
    primary: NavLink[];
    secondary: NavLink[];
    searchArticles: string;
    openMenu: string;
    closeMenu: string;
    searchSite: string;
  };
  language: {
    label: string;
    switchTo: string;
    current: string;
    toLight: string;
    toDark: string;
  };
  common: {
    skipToContent: string;
    home: string;
    breadcrumb: string;
    viewAll: string;
    exploreArchive: string;
    techPulseHome: string;
    readArticle: string;
    readMinutes: string;
    page: string;
    of: string;
    previousPage: string;
    nextPage: string;
    pagination: string;
    pageNumber: string;
    readingProgress: string;
    tableOfContents: string;
    onThisPage: string;
    show: string;
    hide: string;
    share: string;
    shareOnX: string;
    shareOnLinkedIn: string;
    shareByEmail: string;
    shareEmailBody: string;
    shareViaDevice: string;
    copyUrl: string;
    copyLink: string;
    copied: string;
    pressCopy: string;
    copiedToast: string;
    sponsored: string;
    sponsoredLinks: string;
    advertisement: string;
    noContent: string;
    latestYear: string;
    archive: string;
    notFoundTitle: string;
  };
  counts: {
    article: PluralForms;
    news: PluralForms;
    publishedArticles: PluralForms;
    matchingArticles: PluralForms;
  };
  footer: {
    sections: string;
    publication: string;
    moreSections: string;
    allTopics: string;
    blurb: string;
    rights: string;
    disclaimer: string;
  };
  home: {
    srTitle: string;
    topStories: string;
    allNews: string;
    latestEdition: string;
    independent: string;
    readerSupported: string;
    frontPage: string;
    featuredReporting: string;
    featuredBlurb: string;
    justPublished: string;
    latestNews: string;
    editorsPicks: string;
    popularThisWeek: string;
    popularBlurb: string;
    paginationLabel: string;
  };
  archive: {
    eyebrow: string;
    articles: string;
    topStories: string;
    moreInCategory: string;
    exploreOther: string;
    fallbackDescription: string;
    empty: string;
  };
  article: {
    editorialDesk: string;
    tags: string;
    moreIn: string;
    writtenBy: string;
    bylineBlurb: string;
    previous: string;
    next: string;
    related: string;
    continueReading: string;
    published: string;
    updated: string;
    readTime: string;
    navigation: string;
    category: string;
    coverAlt: string;
  };
  search: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
    tryThese: string;
    suggestions: string[];
    noMatch: string;
    matches: string;
    noResults: string;
    noResultsBody: string;
    popularStarts: string;
    label: string;
    clear: string;
    summary: string;
  };
  newsletter: {
    badge: string;
    heading: string;
    body: string;
    emailLabel: string;
    subscribe: string;
    disabledTitle: string;
    note: string;
    demoLabel: string;
    demoBody: string;
    noteDisconnected: string;
    policyConnected: string;
    policyDisabled: string;
  };
  pages: {
    about: AboutCopy;
    contact: ContactCopy;
    privacy: LegalCopy;
    terms: LegalCopy;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    backHome: string;
    searchArchive: string;
    exploreSections: string;
  };
  error: {
    title: string;
    body: string;
    detail: string;
    reference: string;
    retry: string;
  };
}

const en: Dictionary = {
  meta: {
    title: "TechPulse — Technology & IT News, Explained",
    description:
      "Independent technology journalism and practical engineering guides covering AI, software development, cybersecurity, cloud, hardware, Linux, and more.",
    tagline: "Technology, translated.",
    keywords: [
      "technology news",
      "software engineering",
      "artificial intelligence",
      "cybersecurity",
      "cloud computing",
      "Linux",
      "hardware",
    ],
  },
  nav: {
    home: "Home",
    about: "About",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    sections: "Sections",
    search: "Search",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    primary: [
      { label: "Home", href: "/" },
      { label: "AI & ML", href: "/category/artificial-intelligence" },
      { label: "Software", href: "/category/nextjs-development" },
      { label: "Security", href: "/category/cybersecurity" },
      { label: "Hardware", href: "/category/hardware" },
    ],
    secondary: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ],
    searchArticles: "Search articles",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    searchSite: "Search TechPulse",
  },
  language: {
    label: "Language",
    switchTo: "Switch language",
    current: "Current language",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  common: {
    skipToContent: "Skip to content",
    home: "Home",
    breadcrumb: "Breadcrumb",
    viewAll: "View all",
    exploreArchive: "Explore the full archive",
    techPulseHome: "TechPulse home",
    readArticle: "Read story",
    readMinutes: "min read",
    page: "Page",
    of: "of",
    previousPage: "Previous page",
    nextPage: "Next page",
    pagination: "Page navigation",
    pageNumber: "Page",
    readingProgress: "Reading progress",
    tableOfContents: "Table of contents",
    onThisPage: "On this page",
    show: "Show",
    hide: "Hide",
    share: "Share",
    shareOnX: "Share on X",
    shareOnLinkedIn: "Share on LinkedIn",
    shareByEmail: "Share by email",
    shareEmailBody: "You might find this useful:",
    shareViaDevice: "Share via device",
    copyUrl: "Copy article URL",
    copyLink: "Copy link",
    copied: "Copied",
    pressCopy: "Press ⌘C",
    copiedToast: "Article URL copied to clipboard",
    sponsored: "Sponsored",
    sponsoredLinks: "Sponsored links",
    advertisement: "Advertisement",
    noContent: "This article has no content yet.",
    latestYear: "Latest year",
    archive: "Archive",
    notFoundTitle: "Page not found",
  },
  counts: {
    article: { one: "article", other: "articles" },
    news: { one: "story", other: "stories" },
    publishedArticles: { one: "published article", other: "published articles" },
    matchingArticles: { one: "matching article", other: "matching articles" },
  },
  footer: {
    sections: "Sections",
    publication: "Publication",
    moreSections: "More sections",
    allTopics: "All topics",
    blurb:
      "Independent technology journalism and practical engineering guides — built as a fully static publication.",
    rights: "All rights reserved.",
    disclaimer:
      "{site} is an information and education site. Articles are published to explain technology concepts and practice.",
  },
  home: {
    srTitle: "TechPulse — independent IT and technology news, explained",
    topStories: "Top stories",
    allNews: "All news",
    latestEdition: "Latest edition",
    independent: "Independent technology journalism",
    readerSupported: "Reader supported, no paywall",
    frontPage: "Front page",
    featuredReporting: "Featured reporting",
    featuredBlurb: "Analysis and practical guides, selected by the editorial desk.",
    justPublished: "Just published",
    latestNews: "Latest news",
    editorsPicks: "Editor’s picks",
    popularThisWeek: "Popular this week",
    popularBlurb:
      "Ranked by editorial signals — not inflated view counts.",
    paginationLabel: "Latest stories navigation",
  },
  archive: {
    eyebrow: "Section",
    articles: "Articles",
    topStories: "Top stories",
    moreInCategory: "More in this section",
    exploreOther: "Explore other sections",
    fallbackDescription: "Articles filed under",
    empty: "No articles have been published in this section yet.",
  },
  article: {
    editorialDesk: "Editorial desk",
    tags: "Tags",
    moreIn: "More in",
    writtenBy: "Written by",
    bylineBlurb:
      "Reporting and analysis for TechPulse. This article is sample editorial content included in a demonstration site.",
    previous: "Previous article",
    next: "Next article",
    related: "Related articles",
    continueReading: "Continue reading",
    published: "Published",
    updated: "Updated",
    readTime: "Reading time",
    navigation: "Article navigation",
    category: "Section",
    coverAlt: "article cover image",
  },
  search: {
    eyebrow: "Archive",
    title: "Search TechPulse",
    description:
      "Find coverage and guides on AI, software engineering, security, cloud, hardware, and more. Every search runs locally in your browser — no external search service and no query tracking.",
    placeholder: "Search by title, section, tag, or phrase…",
    tryThese: "Try:",
    suggestions: ["AI", "security", "Next.js", "cloud", "Linux", "React"],
    noMatch: "No matching articles",
    matches: "matching articles",
    noResults: "No results",
    noResultsBody:
      "Try a shorter phrase, a section such as “cybersecurity”, or a tag such as “typescript”. Search runs entirely in your browser against local article metadata.",
    popularStarts: "Popular starting points",
    label: "Search articles, topics, and tags…",
    clear: "Clear search",
    summary:
      "Searching {count} published articles. Draft articles never enter the search index. Results update as you type and match titles, excerpts, sections, tags, authors, and article bodies.",
  },
  newsletter: {
    badge: "TechPulse newsletter",
    heading: "One measured technology briefing, every weekday.",
    body: "A concise summary of the engineering stories that matter — written by practitioners, not press releases.",
    emailLabel: "Email address",
    subscribe: "Subscribe",
    disabledTitle: "Newsletter delivery is not connected in this demo",
    note: "You will receive a confirmation email from Buttondown. Unsubscribe at any time, and your address is never sold.",
    demoLabel: "Demo note:",
    demoBody:
      "newsletter delivery is not connected. This form does not send or store your email address.",
    noteDisconnected: "Newsletter delivery is not connected.",
    policyConnected:
      "Newsletter subscriptions are handled by Buttondown, an external mailing service described under Newsletter below.",
    policyDisabled: "This site has no connected newsletter service.",
  },
  pages: {
    about: {
      eyebrow: "About",
      title: "Technology, translated.",
      description:
        "TechPulse is an independent technology magazine concept: clear coverage, practical engineering guides, and analysis for the people who build and run software.",
      intro:
        "Technology coverage is often either too loud or too dense. TechPulse exists to be neither. We explain what changed, why it matters, and what a careful practitioner should do about it.",
      sectionsLabel: "Section",
      sectionsCta: "Visit section",
      standardsEyebrow: "Editorial standards",
      standardsTitle: "How we work",
      standards: [
        {
          title: "Explanation, not amplification",
          body: "We choose clear, practical explanation over hype. Articles are written to help technology practitioners understand a topic, not to chase a sensational headline.",
        },
        {
          title: "Honest labelling",
          body: "Educational analysis is separated from time-sensitive news. This demo also states its limitations instead of simulating features that do not exist.",
        },
        {
          title: "Built in the open",
          body: "This publication is a static Next.js application. Every article is stored as a Markdown file in the repository, so the content model is transparent and portable.",
        },
      ],
      asideTitle: "Demonstration publication",
      asideBody:
        "This site is a portfolio and engineering demo, not an operating newsroom. Author names are sample personas, the articles are educational content written for this project, and no story should be read as an official announcement or a report of current events.",
      asideBodyMuted:
        "The code is designed to deploy as a fully static Next.js site on Vercel, with Markdown files as the single source of truth for all article content.",
      ctaArchive: "Explore the archive",
      ctaContact: "Contact the desk",
      buildTitle: "How the site is built",
      buildBlocks: [
        {
          kind: "p",
          text: "The application uses the Next.js App Router with React Server Components, TypeScript, and Tailwind CSS. Articles are Markdown files with validated frontmatter, read at build time with `gray-matter` and rendered through a remark/rehype pipeline. There is no database, no CMS, no authentication, and no external content API. The result is a small, fast, cacheable site that can be hosted anywhere serving static files.",
        },
        {
          kind: "p",
          text: "Search, reading progress, the table of contents, and theme preference are the only meaningful pieces of client-side JavaScript. Everything else — including the full article archive, category pages, and structured data — is rendered ahead of time. The interface and every article ship in both English and Indonesian.",
        },
      ],
      blocks: [
        {
          kind: "p",
          text: "Our sections cover the systems that modern software is built on — from model evaluation and retrieval systems to rendering architecture, identity, cloud cost, Linux performance, and mobile performance budgets. Each section has its own archive and a consistent editorial angle: practical, specific, and not deferential to vendors.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Talk to the desk.",
      description:
        "Questions, corrections, and story ideas are welcome. This demonstration version has no connected inbox, so the addresses below are illustrative only.",
      noticeTitle: "No connected contact form",
      noticeBody:
        "TechPulse is a static demonstration site with no backend, no database, and no email service. Messages sent to the addresses below will not be received or stored. Those addresses use the reserved `.example` domain to make this clear.",
      channelsHeading: "Editorial contacts",
      channels: [
        {
          title: "Editorial",
          address: "editorial@techpulse.example",
          body: "Story ideas, corrections, and questions about our coverage and methodology.",
        },
        {
          title: "Security reporting",
          address: "security@techpulse.example",
          body: "Responsible disclosure for issues in this site or its dependencies. Please do not open a public issue for an unpatched vulnerability.",
        },
        {
          title: "Partnerships",
          address: "partners@techpulse.example",
          body: "Licensing, syndication, and editorial collaboration enquiries.",
        },
      ],
      unmonitored: "Unmonitored",
      ctaAbout: "About TechPulse",
      ctaPrivacy: "Privacy policy",
      blocks: [
        { kind: "h2", text: "For a production deployment" },
        {
          kind: "p",
          text: "A real publication would connect these contact points to a monitored inbox or a form handler with spam protection, confirmation email, and a documented response window. Because this project deliberately avoids a backend and paid services, none of that is simulated here. A fake success message would be worse than an honest marker.",
        },
        {
          kind: "p",
          text: "If you adapt this repository, replace the addresses in `app/[lang]/contact/page.tsx` and `lib/site.ts`, then add your preferred email routing or form provider. Keep the privacy policy aligned with the data that provider processes.",
        },
        { kind: "h2", text: "Corrections policy" },
        {
          kind: "p",
          text: "For factual errors, include the article URL, the sentence in question, and a source that supports the correction. Substantive corrections are marked with an update timestamp and a short note on the article. Typo fixes are made without notice.",
        },
        { kind: "h2", text: "Security reports" },
        {
          kind: "p",
          text: "Include a description of the issue, reproduction steps, and relevant logs. Please avoid including personal data or live credentials. This demo has no bug bounty programme.",
        },
      ],
    },
    privacy: {
      eyebrow: "Privacy",
      title: "Privacy Policy",
      description:
        "A plain, short explanation of what this static demonstration site does — and does not — do with data.",
      meta: "Demo template · Last updated November 2026",
      asideLead: "This is a template, not legal advice.",
      asideBody:
        "TechPulse is a demonstration project. Before running a real publication, adapt this policy to your jurisdiction, hosting provider, and the services you add, then have it reviewed by a qualified professional.",
      ctaPrimary: { label: "Terms of Service", href: "/terms" },
      ctaSecondary: { label: "Contact", href: "/contact" },
      blocks: [
        { kind: "h2", text: "Summary" },
        {
          kind: "p",
          text: "TechPulse is a static website. It has no user accounts, no comments, and no database. It does not run analytics or build reader profiles. {newsletter} Ads are served by the third-party networks described under Advertising below. The only persistent preferences the app stores in your browser are your theme choice and your language choice.",
        },
        { kind: "h2", text: "Information we do not collect" },
        {
          kind: "ul",
          items: [
            "No names, postal addresses, or phone numbers.",
            "No account credentials, because there are no accounts.",
            "No newsletter subscriptions stored by this site.",
            "No analytics identifiers, and no cross-site tracking run by this site. Third-party ad networks may set their own advertising identifiers; see the Advertising section below.",
            "No search history stored on a server. Search runs in your browser against content already delivered with the site.",
          ],
        },
        { kind: "h2", text: "Local storage in your browser" },
        {
          kind: "p",
          text: "When you switch between light and dark mode, the site stores a single key, `techpulse-theme`, in your browser’s local storage. Its value is only `light` or `dark`. When you pick a language, the site stores a `techpulse-locale` cookie so it can serve the same language on your next visit. Neither value is sent to a server, and both can be removed by clearing site data in your browser.",
        },
        { kind: "h2", text: "Search queries" },
        {
          kind: "p",
          text: "The search page keeps your current query in the page URL so results can be shared or reloaded. This happens locally in your browser using the History API. If you share that URL, the query is visible to anyone who receives it. No search query is sent to an external search service.",
        },
        { kind: "h2", text: "Hosting and server logs" },
        {
          kind: "p",
          text: "As with any website, the hosting provider may process standard technical request data such as IP address, user agent, requested URL, and timestamps for security, reliability, and abuse prevention. This implementation is designed for static hosting; the application itself does not create logs containing personal data. Refer to your hosting provider’s privacy documentation for their retention practices.",
        },
        { kind: "h2", text: "Newsletter" },
        {
          kind: "p",
          text: "The newsletter section is a visual placeholder. Its submit button is disabled and the page states that subscription is not connected. No email address entered into that field is sent, stored, or processed by this application.",
        },
        { kind: "h2", text: "Advertising" },
        {
          kind: "p",
          text: "Pages may load ads served by third parties. TechPulse currently uses Google AdSense, Adsterra, and LeadsLeap. These networks may use cookies, web beacons, and similar technologies to serve, measure, and personalise ads based on your visits to this and other websites.",
        },
        {
          kind: "ul",
          items: [
            "Google, as a third-party vendor, uses cookies to serve ads on this site. Google’s use of advertising cookies enables it and its partners to serve ads based on your visits to this site and/or other sites on the internet.",
            "You can opt out of personalised advertising through [Google Ads Settings](https://adssettings.google.com), or opt out of third-party vendor cookies for personalised advertising at [aboutads.info](https://www.aboutads.info/choices/).",
            "Adsterra may process technical data such as IP address and browser information to serve and measure ads, subject to its own privacy policy.",
            "The LeadsLeap widget displays sponsored links from their advertisers. Links open the advertiser’s site, and LeadsLeap may record clicks and technical data under its own privacy policy.",
          ],
        },
        {
          kind: "p",
          text: "Ad blockers, browser settings, and regional consent controls can prevent or limit these scripts. The site operator does not receive the personal data processed by ad networks.",
        },
        { kind: "h2", text: "Cookies" },
        {
          kind: "p",
          text: "This application sets one first-party cookie, `techpulse-locale`, which records your language choice so the site can serve the same language on your next visit. Advertising partners such as Google, Adsterra, and LeadsLeap may set cookies or similar identifiers in your browser when ads load; see the Advertising section above for opt-out links. Hosting or content delivery infrastructure may use strictly necessary cookies or similar technologies for security and performance; check your provider’s disclosures.",
        },
        { kind: "h2", text: "External links and social sharing" },
        {
          kind: "p",
          text: "Articles may link to external websites. Share buttons only open X, LinkedIn, or your email client after you choose them. Once you leave TechPulse, the destination site’s privacy policy applies. The share buttons do not load third-party tracking scripts before you click.",
        },
        {
          kind: "p",
          text: "The Markdown pipeline supports privacy-enhanced YouTube embeds using `youtube-nocookie.com`. If an article contains such an embed, YouTube may process technical data when you play the video, subject to Google’s policies.",
        },
        { kind: "h2", text: "Children’s privacy" },
        {
          kind: "p",
          text: "This site is a technology publication for a general audience and does not knowingly collect personal information from children. Because no personal information is collected from any visitor, there is no specifically verifiable parental consent mechanism.",
        },
        { kind: "h2", text: "Your rights" },
        {
          kind: "p",
          text: "Privacy laws in some regions grant rights to access, correct, delete, or restrict the processing of personal data. This application stores no personal data about you beyond the local theme and language preferences in your own browser. For data held by the hosting provider, contact that provider or the site operator.",
        },
        { kind: "h2", text: "Changes to this policy" },
        {
          kind: "p",
          text: "If the project adds features that process personal data — such as a working newsletter, comments, or analytics — this policy must be updated before those features are enabled.",
        },
        { kind: "h2", text: "Contact" },
        {
          kind: "p",
          text: "This demo has no monitored inbox. See the [contact page](/contact) for illustrative editorial addresses and an explanation of what a production setup would need.",
        },
      ],
    },
    terms: {
      eyebrow: "Terms",
      title: "Terms of Service",
      description:
        "The basic rules for using this demonstration technology publication.",
      meta: "Demo template · Last updated November 2026",
      asideLead: "Template terms, not legal advice.",
      asideBody:
        "These terms are written for a demonstration project. If you operate this site commercially, replace them with terms reviewed by a qualified lawyer in your jurisdiction.",
      ctaPrimary: { label: "Privacy Policy", href: "/privacy-policy" },
      ctaSecondary: { label: "About TechPulse", href: "/about" },
      blocks: [
        { kind: "h2", text: "1. Acceptance" },
        {
          kind: "p",
          text: "By accessing this website you agree to these terms. If you do not agree, please do not use the site. “TechPulse” refers to this demonstration publication and its maintainers.",
        },
        { kind: "h2", text: "2. What this site is" },
        {
          kind: "p",
          text: "TechPulse is a static technology magazine built with Next.js and Markdown. It is a portfolio and engineering demonstration. Its articles are sample educational content. They are not a live news service, they do not report real current events, and they must not be cited as factual reporting about any company, product, or person. All author names are sample personas.",
        },
        { kind: "h2", text: "3. Content and intellectual property" },
        {
          kind: "p",
          text: "The text, design, and code of the site are provided for demonstration and evaluation. No licence is granted to republish, resell, or redistribute substantial portions of the content, except as permitted by applicable law. You may link to articles, quote short excerpts with attribution, and use the project for personal learning.",
        },
        {
          kind: "p",
          text: "Product names, logos, and trademarks mentioned on this site belong to their respective owners. Their appearance does not imply endorsement or affiliation.",
        },
        { kind: "h2", text: "4. Acceptable use" },
        { kind: "p", text: "You agree not to:" },
        {
          kind: "ul",
          items: [
            "Use the site in a way that violates applicable law or the rights of others.",
            "Attempt to gain unauthorised access to the site, its hosting, or related systems.",
            "Disrupt availability through automated scraping, denial-of-service activity, or excessive requests.",
            "Present sample content as real reporting or attribute fictional statements to real organisations.",
            "Remove attribution or present the content as your own editorial work.",
          ],
        },
        { kind: "h2", text: "5. Not professional advice" },
        {
          kind: "p",
          text: "Content is provided for general information and education. It is not legal, financial, medical, security, or other professional advice. Engineering guidance may not fit your environment. Verify recommendations, test changes, and consult a qualified professional before making significant decisions.",
        },
        { kind: "h2", text: "6. Accuracy and availability" },
        {
          kind: "p",
          text: "The site is provided on an “as is” and “as available” basis. There is no warranty that content is accurate, complete, current, or error-free, or that the site will be available uninterrupted or secure. Features may change or be removed without notice.",
        },
        { kind: "h2", text: "7. External links" },
        {
          kind: "p",
          text: "The site may link to third-party websites and services. Those destinations are not controlled by TechPulse, and their terms and privacy practices apply. A link does not imply endorsement.",
        },
        { kind: "h2", text: "8. Newsletter and interactive features" },
        {
          kind: "p",
          text: "The newsletter form is disabled and is not connected to any mailing service. No subscription is created and no submission is stored. Search and theme preferences run locally in your browser. Social share links only open third-party sites when you choose them.",
        },
        { kind: "h2", text: "9. Limitation of liability" },
        {
          kind: "p",
          text: "To the extent permitted by law, TechPulse and its contributors are not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, profits, or business opportunity arising from use of this site or reliance on its content. Nothing in these terms excludes liability that cannot lawfully be excluded.",
        },
        { kind: "h2", text: "10. Changes to these terms" },
        {
          kind: "p",
          text: "These terms may be updated as the project changes. The revised version takes effect when published on this page. Continued use of the site after a change constitutes acceptance of the revised terms.",
        },
        { kind: "h2", text: "11. Contact" },
        {
          kind: "p",
          text: "This demo has no monitored inbox. See the [contact page](/contact) for illustrative editorial addresses and guidance on adapting this project.",
        },
      ],
    },
  },
  notFound: {
    eyebrow: "Error 404",
    title: "No record of it.",
    body: "This page does not exist, may have moved, or the article is still a draft. Try browsing our archive instead.",
    backHome: "Back to home",
    searchArchive: "Search the archive",
    exploreSections: "Explore sections",
  },
  error: {
    title: "Something went wrong",
    body: "This page hit an unexpected error.",
    detail:
      "The rest of the site should still work. Try reloading this page. If the problem persists, the article data may need to be rebuilt.",
    reference: "Reference:",
    retry: "Try again",
  },
};

const id: Dictionary = {
  meta: {
    title: "TechPulse — Berita Teknologi & IT, Dijelaskan",
    description:
      "Jurnalisme teknologi independen dan panduan teknis praktis yang membahas AI, pengembangan perangkat lunak, keamanan siber, cloud, perangkat keras, Linux, dan lainnya.",
    tagline: "Teknologi, diterjemahkan.",
    keywords: [
      "berita teknologi",
      "rekayasa perangkat lunak",
      "kecerdasan artifisial",
      "keamanan siber",
      "komputasi awan",
      "Linux",
      "perangkat keras",
    ],
  },
  nav: {
    home: "Beranda",
    about: "Tentang",
    contact: "Kontak",
    privacy: "Kebijakan Privasi",
    terms: "Ketentuan Layanan",
    sections: "Rubrik",
    search: "Cari",
    mainNav: "Navigasi utama",
    mobileNav: "Navigasi seluler",
    primary: [
      { label: "Beranda", href: "/" },
      { label: "AI & ML", href: "/category/artificial-intelligence" },
      { label: "Perangkat Lunak", href: "/category/nextjs-development" },
      { label: "Keamanan", href: "/category/cybersecurity" },
      { label: "Perangkat Keras", href: "/category/hardware" },
    ],
    secondary: [
      { label: "Tentang", href: "/about" },
      { label: "Kontak", href: "/contact" },
      { label: "Kebijakan Privasi", href: "/privacy-policy" },
      { label: "Ketentuan Layanan", href: "/terms" },
    ],
    searchArticles: "Cari artikel",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    searchSite: "Cari di TechPulse",
  },
  language: {
    label: "Bahasa",
    switchTo: "Ganti bahasa",
    current: "Bahasa aktif",
    toLight: "Ganti ke mode terang",
    toDark: "Ganti ke mode gelap",
  },
  common: {
    skipToContent: "Lompat ke konten",
    home: "Beranda",
    breadcrumb: "Remah roti",
    viewAll: "Lihat semua",
    exploreArchive: "Jelajahi seluruh arsip",
    techPulseHome: "Beranda TechPulse",
    readArticle: "Baca artikel",
    readMinutes: "menit baca",
    page: "Halaman",
    of: "dari",
    previousPage: "Halaman sebelumnya",
    nextPage: "Halaman berikutnya",
    pagination: "Navigasi halaman",
    pageNumber: "Halaman",
    readingProgress: "Progres baca",
    tableOfContents: "Daftar isi",
    onThisPage: "Di halaman ini",
    show: "Tampilkan",
    hide: "Sembunyikan",
    share: "Bagikan",
    shareOnX: "Bagikan di X",
    shareOnLinkedIn: "Bagikan di LinkedIn",
    shareByEmail: "Bagikan lewat email",
    shareEmailBody: "Mungkin ini berguna untuk Anda:",
    shareViaDevice: "Bagikan lewat perangkat",
    copyUrl: "Salin URL artikel",
    copyLink: "Salin tautan",
    copied: "Tersalin",
    pressCopy: "Tekan ⌘C",
    copiedToast: "URL artikel disalin ke clipboard",
    sponsored: "Bersponsor",
    sponsoredLinks: "Tautan bersponsor",
    advertisement: "Iklan",
    noContent: "Artikel ini belum memiliki konten.",
    latestYear: "Tahun terbaru",
    archive: "Arsip",
    notFoundTitle: "Halaman tidak ditemukan",
  },
  counts: {
    article: { one: "artikel", other: "artikel" },
    news: { one: "berita", other: "berita" },
    publishedArticles: { one: "artikel terbit", other: "artikel terbit" },
    matchingArticles: { one: "artikel cocok", other: "artikel cocok" },
  },
  footer: {
    sections: "Rubrik",
    publication: "Publikasi",
    moreSections: "Rubrik lainnya",
    allTopics: "Semua topik",
    blurb:
      "Jurnalisme teknologi independen dan panduan teknis praktis — dibangun sebagai publikasi statis sepenuhnya.",
    rights: "Seluruh hak cipta dilindungi.",
    disclaimer:
      "{site} adalah situs informasi dan edukasi. Artikel diterbitkan untuk menjelaskan konsep dan praktik teknologi.",
  },
  home: {
    srTitle: "TechPulse — berita IT dan teknologi independen, dijelaskan",
    topStories: "Berita utama",
    allNews: "Semua berita",
    latestEdition: "Edisi terbaru",
    independent: "Jurnalisme teknologi independen",
    readerSupported: "Didukung pembaca, tanpa paywall",
    frontPage: "Halaman utama",
    featuredReporting: "Laporan pilihan",
    featuredBlurb: "Analisis dan panduan praktis, dipilih oleh meja redaksi.",
    justPublished: "Baru diterbitkan",
    latestNews: "Berita terbaru",
    editorsPicks: "Kurasi editor",
    popularThisWeek: "Populer minggu ini",
    popularBlurb:
      "Diurutkan berdasarkan sinyal editorial — bukan angka tampilan yang digelembungkan.",
    paginationLabel: "Navigasi artikel terbaru",
  },
  archive: {
    eyebrow: "Rubrik",
    articles: "Artikel",
    topStories: "Berita utama",
    moreInCategory: "Lainnya di rubrik ini",
    exploreOther: "Jelajahi rubrik lainnya",
    fallbackDescription: "Artikel dengan rubrik",
    empty: "Belum ada artikel yang diterbitkan di rubrik ini.",
  },
  article: {
    editorialDesk: "Meja redaksi",
    tags: "Tagar",
    moreIn: "Lainnya di",
    writtenBy: "Ditulis oleh",
    bylineBlurb:
      "Liputan dan analisis untuk TechPulse. Artikel ini adalah contoh konten editorial yang disertakan pada situs demonstrasi.",
    previous: "Artikel sebelumnya",
    next: "Artikel berikutnya",
    related: "Artikel terkait",
    continueReading: "Lanjut membaca",
    published: "Diterbitkan",
    updated: "Diperbarui",
    readTime: "Waktu baca",
    navigation: "Navigasi artikel",
    category: "Rubrik",
    coverAlt: "gambar sampul artikel",
  },
  search: {
    eyebrow: "Arsip",
    title: "Cari di TechPulse",
    description:
      "Temukan liputan dan panduan seputar AI, rekayasa perangkat lunak, keamanan, cloud, perangkat keras, dan lainnya. Semua pencarian berjalan lokal di browser Anda — tanpa layanan pencarian eksternal dan tanpa pelacakan kueri.",
    placeholder: "Cari berdasarkan judul, rubrik, tagar, atau frasa…",
    tryThese: "Coba:",
    suggestions: ["AI", "keamanan", "Next.js", "cloud", "Linux", "React"],
    noMatch: "Tidak ada artikel yang cocok",
    matches: "artikel cocok",
    noResults: "Tidak ada hasil",
    noResultsBody:
      "Coba frasa yang lebih pendek, rubrik seperti “keamanan siber”, atau tagar seperti “typescript”. Pencarian berjalan sepenuhnya di browser Anda pada metadata artikel lokal.",
    popularStarts: "Titik mulai populer",
    label: "Cari artikel, topik, dan tagar…",
    clear: "Hapus pencarian",
    summary:
      "Mencari di {count} artikel terbit. Artikel draf tidak pernah dimasukkan ke indeks pencarian. Hasil diperbarui saat Anda mengetik dan mencocokkan judul, kutipan, rubrik, tagar, penulis, serta isi artikel.",
  },
  newsletter: {
    badge: "Buletin TechPulse",
    heading: "Satu ringkasan teknologi yang matang, setiap hari kerja.",
    body: "Rangkuman ringkas dari kisah rekayasa yang penting — ditulis oleh praktisi, bukan siaran pers.",
    emailLabel: "Alamat email",
    subscribe: "Berlangganan",
    disabledTitle: "Pengiriman buletin belum terhubung di demo ini",
    note: "Anda akan menerima email konfirmasi dari Buttondown. Berhenti berlangganan kapan saja, dan alamat Anda tidak pernah kami jual.",
    demoLabel: "Catatan demo:",
    demoBody:
      "pengiriman buletin belum terhubung. Formulir ini tidak mengirim atau menyimpan alamat email Anda.",
    noteDisconnected: "Pengiriman buletin belum terhubung.",
    policyConnected:
      "Langganan buletin ditangani oleh Buttondown, layanan surat eksternal yang dijelaskan pada bagian Buletin di bawah.",
    policyDisabled: "Situs ini tidak memiliki layanan buletin yang terhubung.",
  },
  pages: {
    about: {
      eyebrow: "Tentang",
      title: "Teknologi, diterjemahkan.",
      description:
        "TechPulse adalah konsep majalah teknologi independen: liputan yang jernih, panduan teknis yang praktis, dan analisis untuk orang yang membangun serta menjalankan perangkat lunak.",
      intro:
        "Liputan teknologi sering kali terlalu heboh atau terlalu rumit. TechPulse hadir untuk menjadi keduanya. Kami menjelaskan apa yang berubah, mengapa itu penting, dan apa yang sebaiknya dilakukan seorang praktisi yang cermat.",
      sectionsLabel: "Rubrik",
      sectionsCta: "Kunjungi rubrik",
      standardsEyebrow: "Standar editorial",
      standardsTitle: "Cara kami bekerja",
      standards: [
        {
          title: "Penjelasan, bukan amplifikasi",
          body: "Kami memilih penjelasan yang jelas dan praktis dibanding sensasi. Artikel ditulis untuk membantu praktisi teknologi memahami sebuah topik, bukan mengejar judul sensasional.",
        },
        {
          title: "Pelabelan yang jujur",
          body: "Analisis edukatif dipisahkan dari berita yang bergantung pada waktu. Demo ini juga menyatakan batasannya, bukan menyimulasikan fitur yang tidak ada.",
        },
        {
          title: "Dibangun secara terbuka",
          body: "Publikasi ini adalah aplikasi Next.js statis. Setiap artikel tersimpan sebagai berkas Markdown di repositori, sehingga model kontennya transparan dan mudah dipindahkan.",
        },
      ],
      asideTitle: "Publikasi demonstrasi",
      asideBody:
        "Situs ini adalah portofolio dan demonstrasi rekayasa, bukan organisasi berita yang beroperasi. Nama penulis adalah persona contoh, artikel merupakan konten edukatif yang ditulis untuk proyek ini, dan tidak ada kisah yang boleh dibaca sebagai pengumuman resmi atau laporan peristiwa terkini.",
      asideBodyMuted:
        "Kode ini dirancang untuk diterapkan sebagai situs Next.js statis sepenuhnya di Vercel, dengan berkas Markdown sebagai satu-satunya sumber kebenaran untuk seluruh konten artikel.",
      ctaArchive: "Jelajahi arsip",
      ctaContact: "Hubungi redaksi",
      buildTitle: "Bagaimana situs ini dibangun",
      buildBlocks: [
        {
          kind: "p",
          text: "Aplikasi ini menggunakan Next.js App Router dengan React Server Component, TypeScript, dan Tailwind CSS. Artikel adalah berkas Markdown dengan frontmatter yang divalidasi, dibaca saat build dengan `gray-matter` dan dirender melalui pipeline remark/rehype. Tidak ada basis data, CMS, autentikasi, maupun API konten eksternal. Hasilnya adalah situs kecil, cepat, dan mudah di-cache yang dapat dihosting di mana saja yang menyajikan berkas statis.",
        },
        {
          kind: "p",
          text: "Pencarian, progres baca, daftar isi, dan preferensi tema adalah satu-satunya bagian JavaScript sisi klien yang berarti. Selebihnya — termasuk seluruh arsip artikel, halaman rubrik, dan data terstruktur — dirender lebih dulu saat build. Antarmuka dan seluruh artikel tersedia dalam bahasa Inggris dan bahasa Indonesia.",
        },
      ],
      blocks: [
        {
          kind: "p",
          text: "Rubrik kami mencakup sistem yang menjadi fondasi perangkat lunak modern — dari evaluasi model dan sistem retrieval hingga arsitektur rendering, identitas, biaya cloud, performa Linux, dan anggaran performa mobile. Setiap rubrik memiliki arsip sendiri dan sudut pandang editorial yang konsisten: praktis, spesifik, dan tidak menunduk pada vendor.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      title: "Bicara dengan redaksi.",
      description:
        "Pertanyaan, koreksi, dan ide liputan sangat diterima. Versi demonstrasi ini tidak memiliki kotak masuk yang terhubung, sehingga alamat di bawah hanya ilustrasi.",
      noticeTitle: "Tidak ada formulir kontak yang terhubung",
      noticeBody:
        "TechPulse adalah situs demonstrasi statis tanpa backend, tanpa basis data, dan tanpa layanan email. Pesan yang dikirim ke alamat di bawah tidak akan diterima atau disimpan. Alamat tersebut memakai domain khusus `.example` agar hal ini jelas.",
      channelsHeading: "Kontak redaksi",
      channels: [
        {
          title: "Redaksi",
          address: "editorial@techpulse.example",
          body: "Ide liputan, koreksi, dan pertanyaan tentang cakupan serta metodologi kami.",
        },
        {
          title: "Pelaporan keamanan",
          address: "security@techpulse.example",
          body: "Pengungkapan bertanggung jawab untuk masalah pada situs ini atau dependensinya. Mohon jangan membuka issue publik untuk kerentanan yang belum ditambal.",
        },
        {
          title: "Kemitraan",
          address: "partners@techpulse.example",
          body: "Pertanyaan seputar lisensi, sindikasi, dan kolaborasi editorial.",
        },
      ],
      unmonitored: "Tidak dipantau",
      ctaAbout: "Tentang TechPulse",
      ctaPrivacy: "Kebijakan privasi",
      blocks: [
        { kind: "h2", text: "Untuk penerapan produksi" },
        {
          kind: "p",
          text: "Publikasi sungguhan akan menghubungkan titik kontak ini ke kotak masuk yang dipantau atau penangan formulir dengan perlindungan spam, email konfirmasi, dan jendela respons yang terdokumentasi. Karena proyek ini sengaja menghindari backend dan layanan berbayar, semua itu tidak disimulasikan di sini. Pesan sukses palsu akan lebih buruk daripada penanda yang jujur.",
        },
        {
          kind: "p",
          text: "Jika Anda mengadaptasi repositori ini, ganti alamat di `app/[lang]/contact/page.tsx` dan `lib/site.ts`, lalu tambahkan routing email atau penyedia formulir pilihan Anda. Jaga kebijakan privasi tetap selaras dengan data yang diproses penyedia tersebut.",
        },
        { kind: "h2", text: "Kebijakan koreksi" },
        {
          kind: "p",
          text: "Untuk kesalahan faktual, sertakan URL artikel, kalimat yang bersangkutan, dan sumber yang mendukung koreksi tersebut. Koreksi substantif ditandai dengan timestamp pembaruan dan catatan singkat di artikel. Perbaikan salah ketik dilakukan tanpa pemberitahuan.",
        },
        { kind: "h2", text: "Laporan keamanan" },
        {
          kind: "p",
          text: "Sertakan deskripsi masalah, langkah reproduksi, dan log yang relevan. Mohon hindari menyertakan data pribadi atau kredensial aktif. Demo ini tidak memiliki program bug bounty.",
        },
      ],
    },
    privacy: {
      eyebrow: "Privasi",
      title: "Kebijakan Privasi",
      description:
        "Penjelasan singkat dan lugas tentang apa yang dilakukan — dan tidak dilakukan — situs demonstrasi statis ini terhadap data.",
      meta: "Templat demo · Terakhir diperbarui November 2026",
      asideLead: "Ini adalah templat, bukan nasihat hukum.",
      asideBody:
        "TechPulse adalah proyek demonstrasi. Sebelum menjalankan publikasi sungguhan, sesuaikan kebijakan ini dengan yurisdiksi, penyedia hosting, dan layanan yang Anda tambahkan, lalu mintalah peninjauan dari profesional yang kompeten.",
      ctaPrimary: { label: "Ketentuan Layanan", href: "/terms" },
      ctaSecondary: { label: "Kontak", href: "/contact" },
      blocks: [
        { kind: "h2", text: "Ringkasan" },
        {
          kind: "p",
          text: "TechPulse adalah situs web statis. Situs ini tidak memiliki akun pengguna, komentar, atau basis data. Situs ini tidak menjalankan analitik atau menyusun profil pembaca. {newsletter} Iklan disajikan oleh jaringan pihak ketiga yang dijelaskan pada bagian Periklanan di bawah. Satu-satunya preferensi persisten yang disimpan aplikasi di browser Anda adalah pilihan tema dan pilihan bahasa.",
        },
        { kind: "h2", text: "Informasi yang tidak kami kumpulkan" },
        {
          kind: "ul",
          items: [
            "Tanpa nama, alamat pos, atau nomor telepon.",
            "Tanpa kredensial akun, karena tidak ada akun.",
            "Tanpa langganan buletin yang disimpan situs ini.",
            "Tanpa pengenal analitik, dan tanpa pelacakan lintas situs yang dijalankan oleh situs ini. Jaringan iklan pihak ketiga dapat menetapkan pengenal periklanan mereka sendiri; lihat bagian Periklanan di bawah.",
            "Tanpa riwayat pencarian yang disimpan di server. Pencarian berjalan di browser Anda terhadap konten yang sudah dikirim bersama situs.",
          ],
        },
        { kind: "h2", text: "Penyimpanan lokal di browser" },
        {
          kind: "p",
          text: "Saat Anda beralih antara mode terang dan gelap, situs menyimpan satu kunci, `techpulse-theme`, di penyimpanan lokal browser Anda. Isinya hanya nilai `light` atau `dark`. Saat Anda memilih bahasa, situs menyimpan cookie `techpulse-locale` agar bahasa yang sama dipakai pada kunjungan berikutnya. Kedua nilai ini tidak pernah dikirim ke server dan dapat dihapus dengan membersihkan data situs di browser Anda.",
        },
        { kind: "h2", text: "Kueri pencarian" },
        {
          kind: "p",
          text: "Halaman pencarian menyimpan kueri Anda saat ini di URL halaman agar hasilnya dapat dibagikan atau dimuat ulang. Ini terjadi secara lokal di browser Anda menggunakan History API. Jika Anda membagikan URL tersebut, kuerinya akan terlihat oleh siapa pun yang menerimanya. Tidak ada kueri pencarian yang dikirim ke layanan pencarian eksternal.",
        },
        { kind: "h2", text: "Hosting dan log server" },
        {
          kind: "p",
          text: "Seperti situs web pada umumnya, penyedia hosting dapat memproses data permintaan teknis standar seperti alamat IP, user agent, URL yang diminta, dan timestamp untuk keamanan, keandalan, dan pencegahan penyalahgunaan. Penerapan ini dirancang untuk hosting statis; aplikasi itu sendiri tidak membuat log yang berisi data pribadi. Rujuk dokumentasi privasi penyedia hosting Anda untuk praktik retensinya.",
        },
        { kind: "h2", text: "Buletin" },
        {
          kind: "p",
          text: "Bagian buletin adalah penanda visual. Tombol kirimnya dinonaktifkan dan halaman menyatakan bahwa fungsi langganan belum terhubung. Tidak ada alamat email yang dimasukkan ke kolom tersebut yang dikirim, disimpan, atau diproses oleh aplikasi ini.",
        },
        { kind: "h2", text: "Periklanan" },
        {
          kind: "p",
          text: "Halaman dapat memuat iklan yang disajikan pihak ketiga. TechPulse saat ini menggunakan Google AdSense, Adsterra, dan LeadsLeap. Jaringan ini dapat menggunakan cookie, web beacon, dan teknologi serupa untuk menyajikan, mengukur, dan mempersonalisasi iklan berdasarkan kunjungan Anda ke situs ini dan situs lain.",
        },
        {
          kind: "ul",
          items: [
            "Google, sebagai vendor pihak ketiga, menggunakan cookie untuk menyajikan iklan di situs ini. Penggunaan cookie periklanan oleh Google memungkinkan Google dan mitranya menyajikan iklan berdasarkan kunjungan Anda ke situs ini dan/atau situs lain di internet.",
            "Anda dapat menolak iklan yang dipersonalisasi melalui [Setelan Iklan Google](https://adssettings.google.com), atau menolak cookie vendor pihak ketiga untuk iklan yang dipersonalisasi di [aboutads.info](https://www.aboutads.info/choices/).",
            "Adsterra dapat memproses data teknis seperti alamat IP dan informasi browser untuk menyajikan serta mengukur iklan, tunduk pada kebijakan privasinya sendiri.",
            "Widget LeadsLeap menampilkan tautan bersponsor dari pengiklan mereka. Tautan membuka situs pengiklan, dan LeadsLeap dapat mencatat klik serta data teknis berdasarkan kebijakan privasinya sendiri.",
          ],
        },
        {
          kind: "p",
          text: "Pemblokir iklan, pengaturan browser, dan kontrol persetujuan regional dapat mencegah atau membatasi skrip ini. Operator situs tidak menerima data pribadi yang diproses jaringan iklan.",
        },
        { kind: "h2", text: "Cookie" },
        {
          kind: "p",
          text: "Aplikasi ini menetapkan satu cookie pihak pertama, `techpulse-locale`, yang mencatat pilihan bahasa Anda agar bahasa yang sama dipakai pada kunjungan berikutnya. Mitra periklanan seperti Google, Adsterra, dan LeadsLeap dapat menetapkan cookie atau pengenal serupa di browser Anda saat iklan dimuat; lihat bagian Periklanan di atas untuk tautan penolakan. Infrastruktur hosting atau pengiriman konten dapat menggunakan cookie yang benar-benar diperlukan atau teknologi serupa untuk keamanan dan performa; periksa pengungkapan penyedia Anda.",
        },
        { kind: "h2", text: "Tautan eksternal dan berbagi sosial" },
        {
          kind: "p",
          text: "Artikel dapat menautkan ke situs web eksternal. Tombol berbagi hanya membuka X, LinkedIn, atau klien email Anda setelah Anda memilihnya. Setelah meninggalkan TechPulse, kebijakan privasi situs tujuan berlaku. Tombol berbagi tidak memuat skrip pelacakan pihak ketiga sebelum Anda mengeklik.",
        },
        {
          kind: "p",
          text: "Pipeline Markdown mendukung embed YouTube dengan privasi yang ditingkatkan menggunakan `youtube-nocookie.com`. Jika sebuah artikel memuat embed tersebut, YouTube dapat memproses data teknis saat Anda memutar video, tunduk pada kebijakan Google.",
        },
        { kind: "h2", text: "Privasi anak" },
        {
          kind: "p",
          text: "Situs ini adalah publikasi teknologi untuk audiens umum dan tidak dengan sengaja mengumpulkan informasi pribadi dari anak-anak. Karena tidak ada informasi pribadi yang dikumpulkan dari pengunjung mana pun, tidak disediakan mekanisme persetujuan orang tua yang dapat diverifikasi secara khusus.",
        },
        { kind: "h2", text: "Hak Anda" },
        {
          kind: "p",
          text: "Hukum privasi di beberapa wilayah memberikan hak untuk mengakses, memperbaiki, menghapus, atau membatasi pemrosesan data pribadi. Aplikasi ini tidak menyimpan data pribadi tentang Anda selain preferensi tema dan bahasa lokal di browser Anda sendiri. Untuk data yang disimpan penyedia hosting, hubungi penyedia tersebut atau operator situs.",
        },
        { kind: "h2", text: "Perubahan kebijakan ini" },
        {
          kind: "p",
          text: "Jika proyek menambahkan fitur yang memproses data pribadi — seperti buletin yang berfungsi, komentar, atau analitik — kebijakan ini harus diperbarui sebelum fitur tersebut diaktifkan.",
        },
        { kind: "h2", text: "Kontak" },
        {
          kind: "p",
          text: "Demonstrasi ini tidak memiliki kotak masuk yang dipantau. Lihat [halaman kontak](/contact) untuk alamat editorial ilustratif dan penjelasan tentang apa yang dibutuhkan penyiapan produksi.",
        },
      ],
    },
    terms: {
      eyebrow: "Ketentuan",
      title: "Ketentuan Layanan",
      description:
        "Aturan dasar penggunaan publikasi teknologi demonstrasi ini.",
      meta: "Templat demo · Terakhir diperbarui November 2026",
      asideLead: "Ketentuan templat, bukan nasihat hukum.",
      asideBody:
        "Ketentuan ini ditulis untuk proyek demonstrasi. Jika Anda mengoperasikan situs ini secara komersial, gantilah dengan ketentuan yang telah ditinjau pengacara kompeten di yurisdiksi Anda.",
      ctaPrimary: { label: "Kebijakan Privasi", href: "/privacy-policy" },
      ctaSecondary: { label: "Tentang TechPulse", href: "/about" },
      blocks: [
        { kind: "h2", text: "1. Penerimaan" },
        {
          kind: "p",
          text: "Dengan mengakses situs web ini Anda menyetujui ketentuan ini. Jika Anda tidak menyetujuinya, mohon jangan menggunakan situs ini. “TechPulse” merujuk pada publikasi demonstrasi ini dan para pengelolanya.",
        },
        { kind: "h2", text: "2. Apa itu situs ini" },
        {
          kind: "p",
          text: "TechPulse adalah majalah teknologi statis yang dibangun dengan Next.js dan Markdown. Situs ini merupakan portofolio dan demonstrasi rekayasa. Artikelnya adalah contoh konten edukatif. Artikel tersebut bukan layanan berita langsung, tidak melaporkan peristiwa aktual nyata, dan tidak boleh dikutip sebagai laporan faktual tentang perusahaan, produk, atau orang mana pun. Semua nama penulis adalah persona contoh.",
        },
        { kind: "h2", text: "3. Konten dan kekayaan intelektual" },
        {
          kind: "p",
          text: "Teks, desain, dan kode situs disediakan untuk demonstrasi dan evaluasi. Tidak ada lisensi yang diberikan untuk menerbitkan ulang, menjual kembali, atau mendistribusikan ulang bagian substansial dari konten, kecuali sebagaimana diizinkan hukum yang berlaku. Anda boleh menautkan ke artikel, mengutip kutipan singkat dengan atribusi, dan menggunakan proyek ini untuk pembelajaran pribadi.",
        },
        {
          kind: "p",
          text: "Nama produk, logo, dan merek dagang yang disebutkan di situs ini milik pemiliknya masing-masing. Kemunculannya tidak menyiratkan dukungan atau afiliasi.",
        },
        { kind: "h2", text: "4. Penggunaan yang dapat diterima" },
        { kind: "p", text: "Anda setuju untuk tidak:" },
        {
          kind: "ul",
          items: [
            "Menggunakan situs ini dengan cara yang melanggar hukum yang berlaku atau hak orang lain.",
            "Mencoba memperoleh akses tanpa izin ke situs, hostingnya, atau sistem terkait.",
            "Mengganggu ketersediaan melalui scraping otomatis, aktivitas denial-of-service, atau permintaan berlebihan.",
            "Menyajikan konten contoh sebagai laporan nyata atau mengaitkan pernyataan fiktif kepada organisasi sungguhan.",
            "Menghapus atribusi atau menyajikan konten sebagai karya editorial Anda sendiri.",
          ],
        },
        { kind: "h2", text: "5. Bukan nasihat profesional" },
        {
          kind: "p",
          text: "Konten disediakan untuk informasi umum dan edukasi. Konten ini bukan nasihat hukum, keuangan, medis, keamanan, atau nasihat profesional lainnya. Panduan rekayasa mungkin tidak cocok untuk lingkungan Anda. Verifikasi rekomendasi, uji perubahan, dan konsultasikan dengan profesional yang kompeten sebelum mengambil keputusan berdampak signifikan.",
        },
        { kind: "h2", text: "6. Akurasi dan ketersediaan" },
        {
          kind: "p",
          text: "Situs ini disediakan atas dasar “sebagaimana adanya” dan “sebagaimana tersedia”. Tidak ada jaminan bahwa konten akurat, lengkap, mutakhir, atau bebas kesalahan, atau bahwa situs akan tersedia tanpa gangguan atau aman. Fitur dapat berubah atau dihapus tanpa pemberitahuan.",
        },
        { kind: "h2", text: "7. Tautan eksternal" },
        {
          kind: "p",
          text: "Situs ini dapat menautkan ke situs web dan layanan pihak ketiga. Tujuan tersebut tidak dikendalikan TechPulse, dan ketentuan serta praktik privasi mereka berlaku. Tautan tidak menyiratkan dukungan.",
        },
        { kind: "h2", text: "8. Buletin dan fitur interaktif" },
        {
          kind: "p",
          text: "Formulir buletin dinonaktifkan dan tidak terhubung ke layanan milis apa pun. Tidak ada langganan yang dibuat dan tidak ada pengiriman yang disimpan. Pencarian dan preferensi tema berjalan secara lokal di browser Anda. Tautan berbagi sosial hanya membuka situs pihak ketiga saat Anda memilihnya.",
        },
        { kind: "h2", text: "9. Pembatasan tanggung jawab" },
        {
          kind: "p",
          text: "Sejauh diizinkan hukum, TechPulse dan para kontributornya tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, konsekuensial, atau punitif, maupun atas kehilangan data, keuntungan, atau peluang bisnis yang timbul dari penggunaan situs ini atau ketergantungan pada kontennya. Tidak ada bagian dari ketentuan ini yang mengecualikan tanggung jawab yang secara hukum tidak dapat dikecualikan.",
        },
        { kind: "h2", text: "10. Perubahan ketentuan ini" },
        {
          kind: "p",
          text: "Ketentuan ini dapat diperbarui seiring perubahan proyek. Versi revisi berlaku saat diterbitkan di halaman ini. Penggunaan situs yang berlanjut setelah perubahan merupakan penerimaan atas ketentuan yang telah direvisi.",
        },
        { kind: "h2", text: "11. Kontak" },
        {
          kind: "p",
          text: "Demonstrasi ini tidak memiliki kotak masuk yang dipantau. Lihat [halaman kontak](/contact) untuk alamat editorial ilustratif dan panduan mengadaptasi proyek ini.",
        },
      ],
    },
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Tidak ada catatannya.",
    body: "Halaman ini tidak ada, mungkin sudah dipindahkan, atau artikelnya masih berupa draf. Coba jelajahi arsip kami.",
    backHome: "Kembali ke beranda",
    searchArchive: "Cari di arsip",
    exploreSections: "Jelajahi rubrik",
  },
  error: {
    title: "Terjadi kesalahan",
    body: "Halaman ini mengalami kesalahan tak terduga.",
    detail:
      "Bagian situs lainnya seharusnya masih berfungsi. Coba muat ulang halaman ini. Jika masalah berlanjut, data artikel mungkin perlu dibangun ulang.",
    reference: "Referensi:",
    retry: "Coba lagi",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, id };
