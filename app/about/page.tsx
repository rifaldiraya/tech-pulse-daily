import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Layers, PenLine, ShieldCheck } from "lucide-react";
import { Newsletter } from "@/components/Newsletter";
import { PageHeader } from "@/components/PageHeader";
import { HOME_SECTIONS } from "@/lib/categories";
import { NEWSLETTER } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "TechPulse adalah majalah teknologi demonstrasi yang dibangun dengan Next.js dan Markdown. Pelajari pendekatan editorial, cakupan, dan cara kerja situs ini.",
  alternates: { canonical: "/about" },
};

const STANDARDS = [
  {
    icon: PenLine,
    title: "Penjelasan, bukan amplifikasi",
    body: "Kami memilih penjelasan yang jelas dan praktis dibanding sensasi. Artikel ditulis untuk membantu praktisi teknologi memahami sebuah topik, bukan mengejar judul sensasional.",
  },
  {
    icon: ShieldCheck,
    title: "Pelabelan yang jujur",
    body: "Analisis edukatif dipisahkan dari berita yang bergantung pada waktu. Demo ini juga menyatakan batasannya, bukan menyimulasikan fitur yang tidak ada.",
  },
  {
    icon: Layers,
    title: "Dibangun secara terbuka",
    body: "Publikasi ini adalah aplikasi Next.js statis. Setiap artikel tersimpan sebagai berkas Markdown di repositori, sehingga model kontennya transparan dan mudah dipindahkan.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="Teknologi, diterjemahkan."
        description="TechPulse adalah konsep majalah teknologi independen: liputan yang jernih, panduan teknis yang praktis, dan analisis untuk orang yang membangun serta menjalankan perangkat lunak."
        breadcrumbs={[
          { name: "Beranda", href: "/" },
          { name: "Tentang", href: "/about" },
        ]}
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="article-prose">
            <p className="text-xl leading-relaxed text-ink">
              Liputan teknologi sering kali terlalu heboh atau terlalu rumit.
              TechPulse hadir untuk menjadi keduanya. Kami menjelaskan apa yang
              berubah, mengapa itu penting, dan apa yang sebaiknya dilakukan
              seorang praktisi yang cermat.
            </p>
            <h2>Apa yang kami liput</h2>
            <p>
              Rubrik kami mencakup sistem yang menjadi fondasi perangkat lunak
              modern — dari evaluasi model dan sistem retrieval hingga arsitektur
              rendering, identitas, biaya cloud, performa Linux, dan anggaran
              performa mobile. Setiap rubrik memiliki arsip sendiri dan sudut
              pandang editorial yang konsisten: praktis, spesifik, dan tidak
              menunduk pada vendor.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SECTIONS.map((section) => (
              <Link
                key={section.title}
                href={section.href}
                className="group flex flex-col rounded-xl border border-hairline bg-canvas p-5 transition-colors hover:border-brand"
              >
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand">
                  Rubrik
                </span>
                <span className="mt-2 text-base font-bold text-ink transition-colors group-hover:text-brand">
                  {section.title}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {section.description}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                  Kunjungi rubrik
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <section aria-labelledby="standards-heading" className="mt-14">
            <p className="eyebrow">Standar editorial</p>
            <h2
              id="standards-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl"
            >
              Cara kami bekerja
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {STANDARDS.map((standard) => (
                <div
                  key={standard.title}
                  className="rounded-xl border border-hairline bg-subtle p-5"
                >
                  <standard.icon
                    className="size-5 text-brand"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-sm font-bold text-ink">
                    {standard.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {standard.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <aside className="mt-12 rounded-2xl border border-brand/25 bg-brand/5 p-6 sm:p-7">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-ink">
              <Info className="size-4 text-brand" aria-hidden="true" />
              Publikasi demonstrasi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Situs ini adalah portofolio dan demonstrasi rekayasa, bukan organisasi
              berita yang beroperasi. Nama penulis adalah persona contoh, artikel
              merupakan konten edukatif yang ditulis untuk proyek ini, dan tidak ada
              kisah yang boleh dibaca sebagai pengumuman resmi atau laporan peristiwa
              terkini.{" "}
              {NEWSLETTER.enabled
                ? "Formulir buletin mengirim data ke layanan surat eksternal (Buttondown) dan memerlukan email konfirmasi sebelum langganan aktif."
                : "Pengiriman buletin belum terhubung."}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Kode ini dirancang untuk diterapkan sebagai situs Next.js statis
              sepenuhnya di Vercel, dengan berkas Markdown sebagai satu-satunya
              sumber kebenaran untuk seluruh konten artikel.
            </p>
          </aside>

          <div className="article-prose mt-12">
            <h2>Bagaimana situs ini dibangun</h2>
            <p>
              Aplikasi ini menggunakan Next.js App Router dengan React Server
              Component, TypeScript, dan Tailwind CSS. Artikel adalah berkas
              Markdown dengan frontmatter yang divalidasi, dibaca saat build dengan
              <code>gray-matter</code> dan dirender melalui pipeline remark/rehype.
              Tidak ada basis data, CMS, autentikasi, maupun API konten eksternal.
              Hasilnya adalah situs kecil, cepat, dan mudah di-cache yang dapat
              dihosting di mana saja yang menyajikan berkas statis.
            </p>
            <p>
              Pencarian, progres baca, daftar isi, dan preferensi tema adalah
              satu-satunya bagian JavaScript sisi klien yang berarti. Selebihnya —
              termasuk seluruh arsip artikel, halaman rubrik, dan data terstruktur —
              dirender lebih dulu saat build.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              Jelajahi arsip
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Hubungi redaksi
            </Link>
          </div>
        </div>

        <Newsletter />
      </div>
    </>
  );
}
