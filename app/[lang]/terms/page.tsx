import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NEWSLETTER } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ketentuan Layanan untuk situs demonstrasi TechPulse, termasuk status konten, penggunaan yang dapat diterima, dan penafian.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ketentuan"
        title="Ketentuan Layanan"
        description="Aturan dasar penggunaan publikasi teknologi demonstrasi ini."
        breadcrumbs={[
          { name: "Beranda", href: "/" },
          { name: "Ketentuan Layanan", href: "/terms" },
        ]}
        meta="Templat demo · Terakhir diperbarui November 2026"
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <aside className="mb-10 rounded-xl border border-brand/25 bg-brand/5 p-5">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-ink">
                  Ketentuan templat, bukan nasihat hukum.
                </strong>{" "}
                Ketentuan ini ditulis untuk proyek demonstrasi. Jika Anda
                mengoperasikan situs ini secara komersial, gantilah dengan
                ketentuan yang telah ditinjau pengacara kompeten di yurisdiksi
                Anda.
              </span>
            </p>
          </aside>

          <div className="article-prose">
            <h2>1. Penerimaan</h2>
            <p>
              Dengan mengakses situs web ini Anda menyetujui ketentuan ini. Jika
              Anda tidak menyetujuinya, mohon jangan menggunakan situs ini.
              &ldquo;TechPulse&rdquo; merujuk pada publikasi demonstrasi ini dan
              para pengelolanya.
            </p>

            <h2>2. Apa itu situs ini</h2>
            <p>
              TechPulse adalah majalah teknologi statis yang dibangun dengan
              Next.js dan Markdown. Situs ini merupakan portofolio dan demonstrasi
              rekayasa. Artikelnya adalah contoh konten edukatif. Artikel tersebut
              bukan layanan berita langsung, tidak melaporkan peristiwa aktual
              nyata, dan tidak boleh dikutip sebagai laporan faktual tentang
              perusahaan, produk, atau orang mana pun. Semua nama penulis adalah
              persona contoh.
            </p>

            <h2>3. Konten dan kekayaan intelektual</h2>
            <p>
              Teks, desain, dan kode situs disediakan untuk demonstrasi dan
              evaluasi. Tidak ada lisensi yang diberikan untuk menerbitkan ulang,
              menjual kembali, atau mendistribusikan ulang bagian substansial dari
              konten, kecuali sebagaimana diizinkan hukum yang berlaku. Anda boleh
              menautkan ke artikel, mengutip kutipan singkat dengan atribusi, dan
              menggunakan proyek ini untuk pembelajaran pribadi.
            </p>
            <p>
              Nama produk, logo, dan merek dagang yang disebutkan di situs ini milik
              pemiliknya masing-masing. Kemunculannya tidak menyiratkan dukungan
              atau afiliasi.
            </p>

            <h2>4. Penggunaan yang dapat diterima</h2>
            <p>Anda setuju untuk tidak:</p>
            <ul>
              <li>
                Menggunakan situs ini dengan cara yang melanggar hukum yang berlaku
                atau hak orang lain.
              </li>
              <li>
                Mencoba memperoleh akses tanpa izin ke situs, hostingnya, atau
                sistem terkait.
              </li>
              <li>
                Mengganggu ketersediaan melalui scraping otomatis, aktivitas
                denial-of-service, atau permintaan berlebihan.
              </li>
              <li>
                Menyajikan konten contoh sebagai laporan nyata atau mengaitkan
                pernyataan fiktif kepada organisasi sungguhan.
              </li>
              <li>
                Menghapus atribusi atau menyajikan konten sebagai karya editorial
                Anda sendiri.
              </li>
            </ul>

            <h2>5. Bukan nasihat profesional</h2>
            <p>
              Konten disediakan untuk informasi umum dan edukasi. Konten ini bukan
              nasihat hukum, keuangan, medis, keamanan, atau nasihat profesional
              lainnya. Panduan rekayasa mungkin tidak cocok untuk lingkungan Anda.
              Verifikasi rekomendasi, uji perubahan, dan konsultasikan dengan
              profesional yang kompeten sebelum mengambil keputusan berdampak
              signifikan.
            </p>

            <h2>6. Akurasi dan ketersediaan</h2>
            <p>
              Situs ini disediakan atas dasar &ldquo;sebagaimana adanya&rdquo; dan
              &ldquo;sebagaimana tersedia&rdquo;. Tidak ada jaminan bahwa konten
              akurat, lengkap, mutakhir, atau bebas kesalahan, atau bahwa situs akan
              tersedia tanpa gangguan atau aman. Fitur dapat berubah atau dihapus
              tanpa pemberitahuan.
            </p>

            <h2>7. Tautan eksternal</h2>
            <p>
              Situs ini dapat menautkan ke situs web dan layanan pihak ketiga.
              Tujuan tersebut tidak dikendalikan TechPulse, dan ketentuan serta
              praktik privasi mereka berlaku. Tautan tidak menyiratkan dukungan.
            </p>

            <h2>8. Buletin dan fitur interaktif</h2>
            {NEWSLETTER.enabled ? (
              <p>
                Langganan buletin dikumpulkan dan dikirim oleh Buttondown, layanan
                milis eksternal. Dengan mengirim formulir Anda menyetujui alamat
                email Anda disimpan oleh layanan tersebut untuk tujuan pengiriman
                buletin, dan Anda dapat berhenti berlangganan dari edisi mana pun.
                Pencarian dan preferensi tema berjalan secara lokal di browser Anda.
                Tautan berbagi sosial hanya membuka situs pihak ketiga saat Anda
                memilihnya.
              </p>
            ) : (
              <p>
                Formulir buletin dinonaktifkan dan tidak terhubung ke layanan milis
                apa pun. Tidak ada langganan yang dibuat dan tidak ada pengiriman
                yang disimpan. Pencarian dan preferensi tema berjalan secara lokal di
                browser Anda. Tautan berbagi sosial hanya membuka situs pihak ketiga
                saat Anda memilihnya.
              </p>
            )}

            <h2>9. Pembatasan tanggung jawab</h2>
            <p>
              Sejauh diizinkan hukum, TechPulse dan para kontributornya tidak
              bertanggung jawab atas kerugian tidak langsung, insidental, khusus,
              konsekuensial, atau punitif, maupun atas kehilangan data, keuntungan,
              atau peluang bisnis yang timbul dari penggunaan situs ini atau
              ketergantungan pada kontennya. Tidak ada bagian dari ketentuan ini yang
              mengecualikan tanggung jawab yang secara hukum tidak dapat
              dikecualikan.
            </p>

            <h2>10. Perubahan ketentuan ini</h2>
            <p>
              Ketentuan ini dapat diperbarui seiring perubahan proyek. Versi revisi
              berlaku saat diterbitkan di halaman ini. Penggunaan situs yang
              berlanjut setelah perubahan merupakan penerimaan atas ketentuan yang
              telah direvisi.
            </p>

            <h2>11. Kontak</h2>
            <p>
              Demonstrasi ini tidak memiliki kotak masuk yang dipantau. Lihat{" "}
              <Link href="/contact">halaman kontak</Link> untuk alamat editorial
              ilustratif dan panduan mengadaptasi proyek ini.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-8">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Tentang TechPulse
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
