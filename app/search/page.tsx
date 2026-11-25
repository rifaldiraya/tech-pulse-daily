import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SearchExperience } from "@/components/SearchExperience";
import { getPopularArticles, getSearchIndex, toSummary } from "@/lib/articles";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Pencarian",
  description:
    "Cari artikel TechPulse berdasarkan judul, rubrik, tagar, atau frasa. Pencarian berjalan sepenuhnya di browser Anda pada arsip artikel lokal.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const documents = getSearchIndex();
  const popular = getPopularArticles(4).map(toSummary);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Beranda", path: "/" },
          { name: "Pencarian", path: "/search" },
        ])}
      />

      <header className="border-b border-hairline bg-subtle">
        <div className="container-page py-10 sm:py-12">
          <p className="eyebrow">Arsip</p>
          <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl">
            Cari di TechPulse
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Temukan liputan dan panduan seputar AI, rekayasa perangkat lunak,
            keamanan, cloud, perangkat keras, dan lainnya. Semua pencarian berjalan
            lokal di browser Anda — tanpa layanan pencarian eksternal dan tanpa
            pelacakan kueri.
          </p>
        </div>
      </header>

      <div className="container-page py-10 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <SearchExperience documents={documents} popular={popular} />
          <p className="mt-10 border-t border-hairline pt-5 text-xs leading-relaxed text-muted">
            Mencari di {documents.length} artikel terbit. Artikel draf tidak pernah
            dimasukkan ke indeks pencarian. Hasil diperbarui saat Anda mengetik dan
            mencocokkan judul, kutipan, rubrik, tagar, penulis, serta isi artikel.
          </p>
        </div>
      </div>
    </>
  );
}
