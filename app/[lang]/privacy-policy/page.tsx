import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NEWSLETTER } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi untuk situs demonstrasi TechPulse: tanpa akun, tanpa analitik, tanpa backend buletin, dan tanpa penjualan data pribadi.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privasi"
        title="Kebijakan Privasi"
        description="Penjelasan singkat dan lugas tentang apa yang dilakukan — dan tidak dilakukan — situs demonstrasi statis ini terhadap data."
        breadcrumbs={[
          { name: "Beranda", href: "/" },
          { name: "Kebijakan Privasi", href: "/privacy-policy" },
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
                  Ini adalah templat, bukan nasihat hukum.
                </strong>{" "}
                TechPulse adalah proyek demonstrasi. Sebelum menjalankan publikasi
                sungguhan, sesuaikan kebijakan ini dengan yurisdiksi, penyedia
                hosting, dan layanan yang Anda tambahkan, lalu mintalah peninjauan
                dari profesional yang kompeten.
              </span>
            </p>
          </aside>

          <div className="article-prose">
            <h2>Ringkasan</h2>
            <p>
              TechPulse adalah situs web statis. Situs ini tidak memiliki akun
              pengguna, komentar, atau basis data. Situs ini tidak menjalankan
              analitik atau menyusun profil pembaca.{" "}
              {NEWSLETTER.enabled
                ? "Langganan buletin ditangani oleh Buttondown, layanan surat eksternal yang dijelaskan pada bagian Buletin di bawah."
                : "Situs ini tidak memiliki layanan buletin yang terhubung."}{" "}
              Iklan disajikan oleh jaringan pihak ketiga yang dijelaskan pada bagian
              Periklanan di bawah. Satu-satunya preferensi persisten yang disimpan
              aplikasi di browser Anda adalah pilihan tema terang atau gelap.
            </p>

            <h2>Informasi yang tidak kami kumpulkan</h2>
            <ul>
              <li>Tanpa nama, alamat pos, atau nomor telepon.</li>
              <li>Tanpa kredensial akun, karena tidak ada akun.</li>
              <li>
                Tanpa langganan buletin yang disimpan situs ini
                {NEWSLETTER.enabled
                  ? "; alamat email yang Anda kirim langsung diteruskan ke Buttondown, seperti dijelaskan di bawah."
                  : ", karena formulir buletin dinonaktifkan dan tidak terhubung ke layanan apa pun."}
              </li>
              <li>
                Tanpa pengenal analitik, dan tanpa pelacakan lintas situs yang
                dijalankan oleh situs ini. Jaringan iklan pihak ketiga dapat
                menetapkan pengenal periklanan mereka sendiri; lihat bagian
                Periklanan di bawah.
              </li>
              <li>
                Tanpa riwayat pencarian yang disimpan di server. Pencarian berjalan
                di browser Anda terhadap konten yang sudah dikirim bersama situs.
              </li>
            </ul>

            <h2>Penyimpanan lokal di browser</h2>
            <p>
              Saat Anda beralih antara mode terang dan gelap, situs menyimpan satu
              kunci, <code>techpulse-theme</code>, di penyimpanan lokal browser Anda.
              Isinya hanya nilai <code>light</code> atau <code>dark</code>. Nilai
              ini tidak pernah dikirim ke server dan dapat dihapus dengan
              membersihkan data situs di browser Anda.
            </p>

            <h2>Kueri pencarian</h2>
            <p>
              Halaman pencarian menyimpan kueri Anda saat ini di URL halaman agar
              hasilnya dapat dibagikan atau dimuat ulang. Ini terjadi secara lokal di
              browser Anda menggunakan History API. Jika Anda membagikan URL
              tersebut, kuerinya akan terlihat oleh siapa pun yang menerimanya.
              Tidak ada kueri pencarian yang dikirim ke layanan pencarian eksternal.
            </p>

            <h2>Hosting dan log server</h2>
            <p>
              Seperti situs web pada umumnya, penyedia hosting dapat memproses data
              permintaan teknis standar seperti alamat IP, user agent, URL yang
              diminta, dan timestamp untuk keamanan, keandalan, dan pencegahan
              penyalahgunaan. Penerapan ini dirancang untuk hosting statis; aplikasi
              itu sendiri tidak membuat log yang berisi data pribadi. Rujuk
              dokumentasi privasi penyedia hosting Anda untuk praktik retensinya.
            </p>

            <h2>Buletin</h2>
            {NEWSLETTER.enabled ? (
              <>
                <p>
                  Buletin dikirim oleh Buttondown, layanan milis eksternal. Saat Anda
                  mengirim formulir, alamat email Anda dikirim langsung dari browser
                  Anda ke Buttondown dan disimpan pada sistem mereka; aplikasi ini
                  tidak menerima atau menyimpannya.
                </p>
                <p>
                  Buttondown mengirim email konfirmasi sebelum langganan Anda aktif.
                  Setiap edisi menyertakan tautan berhenti berlangganan, dan Anda
                  juga dapat meminta kami menghapus alamat Anda kapan saja. Kebijakan
                  privasi Buttondown sendiri mengatur bagaimana mereka memproses data
                  pelanggan atas nama kami.
                </p>
              </>
            ) : (
              <p>
                Bagian buletin adalah penanda visual. Tombol kirimnya dinonaktifkan
                dan halaman menyatakan bahwa fungsi langganan belum terhubung. Tidak
                ada alamat email yang dimasukkan ke kolom tersebut yang dikirim,
                disimpan, atau diproses oleh aplikasi ini.
              </p>
            )}

            <h2>Periklanan</h2>
            <p>
              Halaman dapat memuat iklan yang disajikan pihak ketiga. TechPulse saat
              ini menggunakan Google AdSense, Adsterra, dan LeadsLeap. Jaringan ini
              dapat menggunakan cookie, web beacon, dan teknologi serupa untuk
              menyajikan, mengukur, dan mempersonalisasi iklan berdasarkan kunjungan
              Anda ke situs ini dan situs lain.
            </p>
            <ul>
              <li>
                Google, sebagai vendor pihak ketiga, menggunakan cookie untuk
                menyajikan iklan di situs ini. Penggunaan cookie periklanan oleh
                Google memungkinkan Google dan mitranya menyajikan iklan berdasarkan
                kunjungan Anda ke situs ini dan/atau situs lain di internet.
              </li>
              <li>
                Anda dapat menolak iklan yang dipersonalisasi melalui{" "}
                <a href="https://adssettings.google.com">
                  Setelan Iklan Google
                </a>
                , atau menolak cookie vendor pihak ketiga untuk iklan yang
                dipersonalisasi di{" "}
                <a href="https://www.aboutads.info/choices/">
                  aboutads.info
                </a>
                .
              </li>
              <li>
                Adsterra dapat memproses data teknis seperti alamat IP dan informasi
                browser untuk menyajikan serta mengukur iklan, tunduk pada kebijakan
                privasinya sendiri.
              </li>
              <li>
                Widget LeadsLeap menampilkan tautan bersponsor dari pengiklan mereka.
                Tautan membuka situs pengiklan, dan LeadsLeap dapat mencatat klik
                serta data teknis berdasarkan kebijakan privasinya sendiri.
              </li>
            </ul>
            <p>
              Pemblokir iklan, pengaturan browser, dan kontrol persetujuan regional
              dapat mencegah atau membatasi skrip ini. Operator situs tidak menerima
              data pribadi yang diproses jaringan iklan.
            </p>

            <h2>Cookie</h2>
            <p>
              Aplikasi ini sendiri tidak menetapkan cookie. Mitra periklanan seperti
              Google, Adsterra, dan LeadsLeap dapat menetapkan cookie atau pengenal
              serupa di browser Anda saat iklan dimuat; lihat bagian Periklanan di
              atas untuk tautan penolakan. Infrastruktur hosting atau pengiriman
              konten dapat menggunakan cookie yang benar-benar diperlukan atau
              teknologi serupa untuk keamanan dan performa; periksa pengungkapan
              penyedia Anda.
            </p>

            <h2>Tautan eksternal dan berbagi sosial</h2>
            <p>
              Artikel dapat menautkan ke situs web eksternal. Tombol berbagi hanya
              membuka X, LinkedIn, atau klien email Anda setelah Anda memilihnya.
              Setelah meninggalkan TechPulse, kebijakan privasi situs tujuan berlaku.
              Tombol berbagi tidak memuat skrip pelacakan pihak ketiga sebelum Anda
              mengeklik.
            </p>
            <p>
              Pipeline Markdown mendukung embed YouTube dengan privasi yang
              ditingkatkan menggunakan <code>youtube-nocookie.com</code>. Jika sebuah
              artikel memuat embed tersebut, YouTube dapat memproses data teknis saat
              Anda memutar video, tunduk pada kebijakan Google.
            </p>

            <h2>Privasi anak</h2>
            <p>
              Situs ini adalah publikasi teknologi untuk audiens umum dan tidak
              dengan sengaja mengumpulkan informasi pribadi dari anak-anak. Karena
              tidak ada informasi pribadi yang dikumpulkan dari pengunjung mana pun,
              tidak disediakan mekanisme persetujuan orang tua yang dapat
              diverifikasi secara khusus.
            </p>

            <h2>Hak Anda</h2>
            <p>
              Hukum privasi di beberapa wilayah memberikan hak untuk mengakses,
              memperbaiki, menghapus, atau membatasi pemrosesan data pribadi.
              Aplikasi ini tidak menyimpan data pribadi tentang Anda selain
              preferensi tema lokal di browser Anda sendiri. Untuk data yang disimpan
              penyedia hosting, hubungi penyedia tersebut atau operator situs.
            </p>

            <h2>Perubahan kebijakan ini</h2>
            <p>
              Jika proyek menambahkan fitur yang memproses data pribadi — seperti
              buletin yang berfungsi, komentar, atau analitik — kebijakan ini harus
              diperbarui sebelum fitur tersebut diaktifkan.
            </p>

            <h2>Kontak</h2>
            <p>
              Demonstrasi ini tidak memiliki kotak masuk yang dipantau. Lihat{" "}
              <Link href="/contact">halaman kontak</Link> untuk alamat editorial
              ilustratif dan penjelasan tentang apa yang dibutuhkan penyiapan
              produksi.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-8">
            <Link
              href="/terms"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Ketentuan Layanan
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Kontak
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
