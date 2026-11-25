import type { CategoryDefinition } from "@/types/article";
import { localePath, type Locale } from "./i18n";

/**
 * Every category is backed by the `category` field of an article's frontmatter.
 * Add a category here first, then reference its display name in frontmatter.
 *
 * Slugs are identical in every locale so URLs survive a language switch. Only
 * the display fields are translated.
 */
interface CategoryRecord {
  slug: string;
  name: Record<Locale, string>;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
}

const CATEGORY_RECORDS: CategoryRecord[] = [
  {
    slug: "artificial-intelligence",
    name: {
      en: "Artificial Intelligence",
      id: "Kecerdasan Artifisial",
    },
    tagline: {
      en: "Models, research and the people building them.",
      id: "Model, riset, dan orang-orang yang membangunnya.",
    },
    description: {
      en: "Reporting and analysis on large language models, generative AI, AI governance and the research shaping how machines reason, create and assist.",
      id: "Liputan dan analisis tentang model bahasa besar, AI generatif, tata kelola AI, serta riset yang membentuk cara mesin bernalar, berkarya, dan membantu manusia.",
    },
  },
  {
    slug: "machine-learning",
    name: {
      en: "Machine Learning",
      id: "Machine Learning",
    },
    tagline: {
      en: "The engineering behind intelligent systems.",
      id: "Rekayasa di balik sistem cerdas.",
    },
    description: {
      en: "Practical coverage of model training, evaluation, MLOps, embeddings and the data infrastructure that turns experiments into reliable products.",
      id: "Pembahasan praktis tentang pelatihan model, evaluasi, MLOps, embedding, dan infrastruktur data yang mengubah eksperimen menjadi produk yang andal.",
    },
  },
  {
    slug: "nextjs-development",
    name: {
      en: "Next.js Development",
      id: "Pengembangan Next.js",
    },
    tagline: {
      en: "The React framework, in production.",
      id: "Framework React, di jalur produksi.",
    },
    description: {
      en: "Deep dives into the Next.js App Router, server components, caching, rendering strategies and the patterns that keep modern web applications fast.",
      id: "Pembahasan mendalam tentang App Router Next.js, server component, caching, strategi rendering, dan pola yang menjaga aplikasi web modern tetap cepat.",
    },
  },
  {
    slug: "react-ecosystem",
    name: {
      en: "React Ecosystem",
      id: "Ekosistem React",
    },
    tagline: {
      en: "Components, state and the wider React world.",
      id: "Komponen, state, dan dunia React yang lebih luas.",
    },
    description: {
      en: "Guides and commentary on React itself, the libraries around it, rendering performance, accessibility and the evolving component model.",
      id: "Panduan dan ulasan tentang React, pustaka di sekitarnya, performa rendering, aksesibilitas, dan model komponen yang terus berkembang.",
    },
  },
  {
    slug: "cybersecurity",
    name: {
      en: "Cybersecurity",
      id: "Keamanan Siber",
    },
    tagline: {
      en: "Threats, defences and digital resilience.",
      id: "Ancaman, pertahanan, dan ketahanan digital.",
    },
    description: {
      en: "Clear-eyed security reporting on vulnerabilities, identity, supply-chain risk and the defensive practices that actually reduce exposure.",
      id: "Liputan keamanan yang jernih tentang kerentanan, identitas, risiko rantai pasok, dan praktik pertahanan yang benar-benar menurunkan risiko.",
    },
  },
  {
    slug: "cloud-computing",
    name: {
      en: "Cloud Computing",
      id: "Komputasi Awan",
    },
    tagline: {
      en: "Infrastructure without the hype.",
      id: "Infrastruktur tanpa gembar-gembor.",
    },
    description: {
      en: "Analysis of cloud architecture, cost engineering, multi-cloud strategy and the platform services teams rely on to ship software.",
      id: "Analisis arsitektur cloud, rekayasa biaya, strategi multi-cloud, dan layanan platform yang diandalkan tim untuk merilis perangkat lunak.",
    },
  },
  {
    slug: "linux",
    name: {
      en: "Linux",
      id: "Linux",
    },
    tagline: {
      en: "The open-source foundation.",
      id: "Fondasi sumber terbuka.",
    },
    description: {
      en: "Practical Linux coverage: distributions, the kernel, desktop environments, servers, tooling and the open-source communities behind them.",
      id: "Liputan Linux yang praktis: distribusi, kernel, lingkungan desktop, server, perkakas, dan komunitas sumber terbuka di belakangnya.",
    },
  },
  {
    slug: "programming-languages",
    name: {
      en: "Programming Languages",
      id: "Bahasa Pemrograman",
    },
    tagline: {
      en: "Design, tooling and trade-offs.",
      id: "Desain, perkakas, dan kompromi.",
    },
    description: {
      en: "Language design, type systems, compilers and the day-to-day ergonomics that determine how code is written, reviewed and maintained.",
      id: "Desain bahasa, sistem tipe, kompilator, dan ergonomi sehari-hari yang menentukan bagaimana kode ditulis, ditinjau, dan dirawat.",
    },
  },
  {
    slug: "mobile-technology",
    name: {
      en: "Mobile Technology",
      id: "Teknologi Mobile",
    },
    tagline: {
      en: "Platforms, devices and mobile engineering.",
      id: "Platform, perangkat, dan rekayasa mobile.",
    },
    description: {
      en: "Reporting on iOS, Android, cross-platform frameworks, mobile performance and the devices that put computing in everyone's pocket.",
      id: "Liputan tentang iOS, Android, framework lintas platform, performa mobile, dan perangkat yang menaruh komputasi di saku semua orang.",
    },
  },
  {
    slug: "hardware",
    name: {
      en: "Hardware",
      id: "Perangkat Keras",
    },
    tagline: {
      en: "Silicon, systems and gadgets.",
      id: "Silikon, sistem, dan gadget.",
    },
    description: {
      en: "Coverage of processors, laptops, peripherals, data-centre hardware and the engineering decisions inside the devices we use every day.",
      id: "Liputan tentang prosesor, laptop, periferal, perangkat keras pusat data, dan keputusan rekayasa di dalam perangkat yang kita pakai setiap hari.",
    },
  },
  {
    slug: "devops",
    name: {
      en: "DevOps",
      id: "DevOps",
    },
    tagline: {
      en: "Delivery, reliability and operations.",
      id: "Pengiriman, keandalan, dan operasi.",
    },
    description: {
      en: "Continuous delivery, observability, platform engineering and the operational practices that keep software dependable under real-world load.",
      id: "Continuous delivery, observabilitas, platform engineering, dan praktik operasional yang menjaga perangkat lunak tetap andal di bawah beban nyata.",
    },
  },
  {
    slug: "blockchain",
    name: {
      en: "Blockchain",
      id: "Blockchain",
    },
    tagline: {
      en: "Distributed systems beyond the noise.",
      id: "Sistem terdistribusi di luar kebisingan.",
    },
    description: {
      en: "Technical and editorial coverage of distributed ledgers, smart contracts, cryptography and the real engineering constraints of decentralised systems.",
      id: "Liputan teknis dan editorial tentang ledger terdistribusi, smart contract, kriptografi, dan batasan rekayasa nyata dari sistem terdesentralisasi.",
    },
  },
];

/** All categories, with display fields resolved for one locale. */
export function getCategories(lang: Locale): CategoryDefinition[] {
  return CATEGORY_RECORDS.map((record) => ({
    slug: record.slug,
    name: record.name[lang],
    tagline: record.tagline[lang],
    description: record.description[lang],
  }));
}

export function getCategoryBySlug(
  slug: string,
  lang: Locale,
): CategoryDefinition | undefined {
  return getCategories(lang).find((category) => category.slug === slug);
}

/**
 * Resolves a frontmatter `category` value in any supported locale, so an article
 * keeps its section even if its language differs from the request locale.
 */
export function getCategoryByName(
  name: string,
  lang: Locale,
): CategoryDefinition | undefined {
  const normalised = name.trim().toLowerCase();
  const record = CATEGORY_RECORDS.find(
    (candidate) =>
      candidate.slug === normalised ||
      Object.values(candidate.name).some(
        (label) => label.toLowerCase() === normalised,
      ),
  );
  if (!record) return undefined;
  return {
    slug: record.slug,
    name: record.name[lang],
    tagline: record.tagline[lang],
    description: record.description[lang],
  };
}

/** Display label for a category slug, falling back to the raw slug. */
export function getCategoryLabel(slug: string, lang: Locale): string {
  return getCategoryBySlug(slug, lang)?.name ?? slug;
}

/** Categories shown in the primary navigation dropdown. */
export function getNavigationCategories(lang: Locale): CategoryDefinition[] {
  return getCategories(lang);
}

export function getAllCategorySlugs(): string[] {
  return CATEGORY_RECORDS.map((record) => record.slug);
}

/**
 * Homepage sections. Each section groups one or more canonical categories so the
 * front page can present broader desks without duplicating articles.
 */
const HOME_SECTION_RECORDS: {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  categorySlugs: string[];
  path: string;
}[] = [
  {
    title: {
      en: "AI & Machine Learning",
      id: "AI & Machine Learning",
    },
    description: {
      en: "Models, research and the engineering behind intelligent products.",
      id: "Model, riset, dan rekayasa di balik produk yang cerdas.",
    },
    categorySlugs: ["artificial-intelligence", "machine-learning"],
    path: "/category/artificial-intelligence",
  },
  {
    title: {
      en: "Software Development",
      id: "Pengembangan Perangkat Lunak",
    },
    description: {
      en: "Frameworks, languages and the craft of building software.",
      id: "Framework, bahasa, dan keahlian membangun perangkat lunak.",
    },
    categorySlugs: ["nextjs-development", "react-ecosystem", "programming-languages"],
    path: "/category/nextjs-development",
  },
  {
    title: {
      en: "Cybersecurity",
      id: "Keamanan Siber",
    },
    description: {
      en: "Threats, defences and the practices that reduce risk.",
      id: "Ancaman, pertahanan, dan praktik yang menurunkan risiko.",
    },
    categorySlugs: ["cybersecurity"],
    path: "/category/cybersecurity",
  },
  {
    title: {
      en: "Hardware & Gadgets",
      id: "Perangkat Keras & Gadget",
    },
    description: {
      en: "Silicon, systems and the devices we actually use.",
      id: "Silikon, sistem, dan perangkat yang benar-benar kita pakai.",
    },
    categorySlugs: ["hardware"],
    path: "/category/hardware",
  },
  {
    title: {
      en: "Cloud Computing",
      id: "Komputasi Awan",
    },
    description: {
      en: "Architecture, cost and the platforms teams build on.",
      id: "Arsitektur, biaya, dan platform tempat tim membangun.",
    },
    categorySlugs: ["cloud-computing"],
    path: "/category/cloud-computing",
  },
  {
    title: {
      en: "Mobile Technology",
      id: "Teknologi Mobile",
    },
    description: {
      en: "Platforms, devices and mobile engineering.",
      id: "Platform, perangkat, dan rekayasa mobile.",
    },
    categorySlugs: ["mobile-technology"],
    path: "/category/mobile-technology",
  },
];

export interface HomeSection {
  title: string;
  description: string;
  categorySlugs: string[];
  /** Already locale-prefixed. */
  href: string;
}

/** Homepage sections with localized copy and locale-prefixed hrefs. */
export function getHomeSections(lang: Locale): HomeSection[] {
  return HOME_SECTION_RECORDS.map((record) => ({
    title: record.title[lang],
    description: record.description[lang],
    categorySlugs: record.categorySlugs,
    href: localePath(lang, record.path),
  }));
}
