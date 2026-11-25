import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Mail, PenLine, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Cara menghubungi meja redaksi TechPulse. Situs demonstrasi ini tidak memiliki kotak masuk atau formulir kontak yang terhubung.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  {
    icon: PenLine,
    title: "Redaksi",
    address: "editorial@techpulse.example",
    body: "Ide liputan, koreksi, dan pertanyaan tentang cakupan serta metodologi kami.",
  },
  {
    icon: ShieldCheck,
    title: "Pelaporan keamanan",
    address: "security@techpulse.example",
    body: "Pengungkapan bertanggung jawab untuk masalah pada situs ini atau dependensinya. Mohon jangan membuka issue publik untuk kerentanan yang belum ditambal.",
  },
  {
    icon: Mail,
    title: "Kemitraan",
    address: "partners@techpulse.example",
    body: "Pertanyaan seputar lisensi, sindikasi, dan kolaborasi editorial.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Bicara dengan redaksi."
        description="Pertanyaan, koreksi, dan ide liputan sangat diterima. Versi demonstrasi ini tidak memiliki kotak masuk yang terhubung, sehingga alamat di bawah hanya ilustrasi."
        breadcrumbs={[
          { name: "Beranda", href: "/" },
          { name: "Kontak", href: "/contact" },
        ]}
      />

      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <aside className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-ink">
              <Info className="size-4 text-amber-600" aria-hidden="true" />
              Tidak ada formulir kontak yang terhubung
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              TechPulse adalah situs demonstrasi statis tanpa backend, tanpa basis
              data, dan tanpa layanan email. Pesan yang dikirim ke alamat di bawah
              tidak akan diterima atau disimpan. Alamat tersebut memakai domain
              khusus <code className="font-mono text-xs">.example</code>{" "}
              agar hal ini jelas.
            </p>
          </aside>

          <section aria-labelledby="channels-heading" className="mt-10">
            <h2
              id="channels-heading"
              className="text-sm font-bold uppercase tracking-[0.14em] text-ink"
            >
              Kontak redaksi
            </h2>
            <div className="mt-4 divide-y divide-hairline rounded-xl border border-hairline">
              {CHANNELS.map((channel) => (
                <div
                  key={channel.title}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                    <channel.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-ink">
                      {channel.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {channel.body}
                    </p>
                    <p className="mt-2 font-mono text-xs text-ink">
                      {channel.address}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-hairline px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-muted">
                    Tidak dipantau
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="article-prose mt-12">
            <h2>Untuk penerapan produksi</h2>
            <p>
              Publikasi sungguhan akan menghubungkan titik kontak ini ke kotak masuk
              yang dipantau atau penangan formulir dengan perlindungan spam, email
              konfirmasi, dan jendela respons yang terdokumentasi. Karena proyek ini
              sengaja menghindari backend dan layanan berbayar, semua itu tidak
              disimulasikan di sini. Pesan sukses palsu akan lebih buruk daripada
              penanda yang jujur.
            </p>
            <p>
              Jika Anda mengadaptasi repositori ini, ganti alamat di
              <code>app/contact/page.tsx</code> dan
              <code>lib/site.ts</code>, lalu tambahkan routing email atau penyedia
              formulir pilihan Anda. Jaga kebijakan privasi tetap selaras dengan data
              yang diproses penyedia tersebut.
            </p>
            <h2>Kebijakan koreksi</h2>
            <p>
              Untuk kesalahan faktual, sertakan URL artikel, kalimat yang
              bersangkutan, dan sumber yang mendukung koreksi tersebut. Koreksi
              substantif ditandai dengan timestamp pembaruan dan catatan singkat di
              artikel. Perbaikan salah ketik dilakukan tanpa pemberitahuan.
            </p>
            <h2>Laporan keamanan</h2>
            <p>
              Sertakan deskripsi masalah, langkah reproduksi, dan log yang relevan.
              Mohon hindari menyertakan data pribadi atau kredensial aktif. Demo ini
              tidak memiliki program bug bounty.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Tentang TechPulse
            </Link>
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Kebijakan privasi
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
