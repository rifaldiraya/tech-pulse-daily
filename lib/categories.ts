import type { CategoryDefinition } from "@/types/article";

/**
 * Every category is backed by the `category` field of an article's frontmatter.
 * Add a category here first, then reference its display name in frontmatter.
 */
export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: "artificial-intelligence",
    name: "Kecerdasan Artifisial",
    tagline: "Model, riset, dan orang-orang yang membangunnya.",
    description:
      "Liputan dan analisis tentang model bahasa besar, AI generatif, tata kelola AI, serta riset yang membentuk cara mesin bernalar, berkarya, dan membantu manusia.",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    tagline: "Rekayasa di balik sistem cerdas.",
    description:
      "Pembahasan praktis tentang pelatihan model, evaluasi, MLOps, embedding, dan infrastruktur data yang mengubah eksperimen menjadi produk yang andal.",
  },
  {
    slug: "nextjs-development",
    name: "Pengembangan Next.js",
    tagline: "Framework React, di jalur produksi.",
    description:
      "Pembahasan mendalam tentang App Router Next.js, server component, caching, strategi rendering, dan pola yang menjaga aplikasi web modern tetap cepat.",
  },
  {
    slug: "react-ecosystem",
    name: "Ekosistem React",
    tagline: "Komponen, state, dan dunia React yang lebih luas.",
    description:
      "Panduan dan ulasan tentang React, pustaka di sekitarnya, performa rendering, aksesibilitas, dan model komponen yang terus berkembang.",
  },
  {
    slug: "cybersecurity",
    name: "Keamanan Siber",
    tagline: "Ancaman, pertahanan, dan ketahanan digital.",
    description:
      "Liputan keamanan yang jernih tentang kerentanan, identitas, risiko rantai pasok, dan praktik pertahanan yang benar-benar menurunkan risiko.",
  },
  {
    slug: "cloud-computing",
    name: "Komputasi Awan",
    tagline: "Infrastruktur tanpa gembar-gembor.",
    description:
      "Analisis arsitektur cloud, rekayasa biaya, strategi multi-cloud, dan layanan platform yang diandalkan tim untuk merilis perangkat lunak.",
  },
  {
    slug: "linux",
    name: "Linux",
    tagline: "Fondasi sumber terbuka.",
    description:
      "Liputan Linux yang praktis: distribusi, kernel, lingkungan desktop, server, perkakas, dan komunitas sumber terbuka di belakangnya.",
  },
  {
    slug: "programming-languages",
    name: "Bahasa Pemrograman",
    tagline: "Desain, perkakas, dan kompromi.",
    description:
      "Desain bahasa, sistem tipe, kompilator, dan ergonomi sehari-hari yang menentukan bagaimana kode ditulis, ditinjau, dan dirawat.",
  },
  {
    slug: "mobile-technology",
    name: "Teknologi Mobile",
    tagline: "Platform, perangkat, dan rekayasa mobile.",
    description:
      "Liputan tentang iOS, Android, framework lintas platform, performa mobile, dan perangkat yang menaruh komputasi di saku semua orang.",
  },
  {
    slug: "hardware",
    name: "Perangkat Keras",
    tagline: "Silikon, sistem, dan gadget.",
    description:
      "Liputan tentang prosesor, laptop, periferal, perangkat keras pusat data, dan keputusan rekayasa di dalam perangkat yang kita pakai setiap hari.",
  },
  {
    slug: "devops",
    name: "DevOps",
    tagline: "Pengiriman, keandalan, dan operasi.",
    description:
      "Continuous delivery, observabilitas, platform engineering, dan praktik operasional yang menjaga perangkat lunak tetap andal di bawah beban nyata.",
  },
  {
    slug: "blockchain",
    name: "Blockchain",
    tagline: "Sistem terdistribusi di luar kebisingan.",
    description:
      "Liputan teknis dan editorial tentang ledger terdistribusi, smart contract, kriptografi, dan batasan rekayasa nyata dari sistem terdesentralisasi.",
  },
];

/**
 * Homepage sections. Each section groups one or more canonical categories so the
 * front page can present broader desks without duplicating articles.
 */
export const HOME_SECTIONS: {
  title: string;
  description: string;
  categorySlugs: string[];
  href: string;
}[] = [
  {
    title: "AI & Machine Learning",
    description: "Model, riset, dan rekayasa di balik produk yang cerdas.",
    categorySlugs: ["artificial-intelligence", "machine-learning"],
    href: "/category/artificial-intelligence",
  },
  {
    title: "Pengembangan Perangkat Lunak",
    description: "Framework, bahasa, dan keahlian membangun perangkat lunak.",
    categorySlugs: ["nextjs-development", "react-ecosystem", "programming-languages"],
    href: "/category/nextjs-development",
  },
  {
    title: "Keamanan Siber",
    description: "Ancaman, pertahanan, dan praktik yang menurunkan risiko.",
    categorySlugs: ["cybersecurity"],
    href: "/category/cybersecurity",
  },
  {
    title: "Perangkat Keras & Gadget",
    description: "Silikon, sistem, dan perangkat yang benar-benar kita pakai.",
    categorySlugs: ["hardware"],
    href: "/category/hardware",
  },
  {
    title: "Komputasi Awan",
    description: "Arsitektur, biaya, dan platform tempat tim membangun.",
    categorySlugs: ["cloud-computing"],
    href: "/category/cloud-computing",
  },
  {
    title: "Teknologi Mobile",
    description: "Platform, perangkat, dan rekayasa mobile.",
    categorySlugs: ["mobile-technology"],
    href: "/category/mobile-technology",
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getCategoryByName(name: string): CategoryDefinition | undefined {
  const normalised = name.trim().toLowerCase();
  return CATEGORIES.find(
    (category) =>
      category.name.toLowerCase() === normalised || category.slug === normalised,
  );
}

/** Categories shown in the primary navigation dropdown. */
export function getNavigationCategories(): CategoryDefinition[] {
  return CATEGORIES;
}
