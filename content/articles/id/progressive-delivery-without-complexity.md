---
title: "Progressive Delivery Tanpa Kerumitan"
slug: "progressive-delivery-without-complexity"
description: "Canary release, feature flag, dan rollback otomatis dijelaskan sebagai strategi berlapis — dengan metrik dan guardrail yang membuatnya bisa dipercaya."
category: "DevOps"
tags:
  - DevOps
  - Deployment
  - Feature Flag
  - Observabilitas
author: "TechPulse Admin"
publishedAt: "2026-10-15"
updatedAt: "2026-10-16"
coverImage: "/images/articles/progressive-delivery-without-complexity.png"
coverImageAlt: "Pipeline deployment dengan persentase trafik canary"
readingTime: 7
draft: false
---

# Progressive Delivery Tanpa Kerumitan

Dulu deployment bersifat biner: versi baru menggantikan yang lama, dan Anda berharap. Progressive delivery menggantikan harapan dengan rangkaian paparan terkendali. Ia tidak membutuhkan service mesh, tim platform, atau selusin alat.

Gagasan intinya sederhana: paparkan perubahan ke audiens kecil, amati, dan perluas hanya ketika sinyalnya sehat.

## Pisahkan deployment dari release

Deployment menaruh kode di server. Release memaparkan perilaku ke pengguna. Mencampur keduanya memaksakan risiko yang tidak perlu.

- **Deploy** di balik flag dengan fitur mati.
- **Release** ke pengguna internal, lalu persentase kecil, lalu semua orang.

Pemisahan ini memungkinkan Anda menguji artefaknya di produksi tanpa mengubah pengalaman pengguna. Ia juga membuat rollback menjadi perubahan konfigurasi alih-alih deploy ulang.

## Lapis pertama: rollout bergerbang kesehatan

Sebelum canary, pastikan versi baru bisa start dan melayani trafik. Readiness probe, startup probe, dan smoke test adalah fondasinya.

```yaml
readinessProbe:
  httpGet:
    path: /health/ready
    port: 8080
  periodSeconds: 5
  failureThreshold: 3
```

Endpoint readiness harus memeriksa dependensi yang diperlukan untuk melayani trafik, tanpa menjadi daftar periksa rapuh atas setiap layanan hilir.

## Lapis kedua: canary berdasarkan trafik

Kirim sebagian kecil trafik ke versi baru dan bandingkan dengan baseline. Mulai dari 1–5%, lalu naikkan bertahap.

Bagian pentingnya adalah perbandingan. Tetapkan sinyal sebelum rollout:

| Sinyal | Contoh guardrail |
| --- | --- |
| Tingkat error | Versi baru < baseline + 0,5% |
| Latensi p95 | Versi baru < baseline + 15% |
| Saturasi | CPU dan memori dalam batas |
| Metrik bisnis | Konversi atau tingkat pendaftaran tidak memburuk |

Otomatiskan promosi dan rollback bila memungkinkan. Manusia yang menatap dasbor pukul dua pagi bukanlah strategi.

## Lapis ketiga: feature flag

Flag memisahkan release dari deploy dan memungkinkan penargetan per kohort. Ia juga sumber utang jika dibiarkan tanpa kendali.

Higiene flag yang baik:

1. Setiap flag punya pemilik dan tanggal kedaluwarsa.
2. Flag default mati di produksi.
3. Penghapusan adalah bagian dari definisi selesai.
4. Evaluasi flag dicatat untuk debugging.
5. Jalur kritis tidak bergantung pada ketersediaan layanan flag jarak jauh.

Hindari memakai flag sebagai sistem konfigurasi permanen. Ia sakelar sementara, bukan basis data.

## Rollback harus membosankan

Rencana rollback yang tidak pernah dilatih hanyalah kabar burung. Ujilah di staging dan, bila aman, di produksi dengan perubahan no-op.

Opsi rollback, berurutan menurut kecepatan:

1. Matikan feature flag-nya.
2. Alihkan trafik kembali ke versi sebelumnya.
3. Deploy ulang artefak sebelumnya.
4. Roll forward dengan perbaikan.

Opsi pertama hampir selalu harus tersedia. Rancang migrasi agar versi lama dan baru bisa berjalan bersamaan.

> Jika migrasi basis data menghalangi rollback, Anda punya deployment satu arah, bukan progressive.

## Observabilitas adalah control plane-nya

Progressive delivery bergantung pada telemetri yang bisa dipercaya. Minimal, lacak laju permintaan, tingkat error, latensi, saturasi, dan satu sinyal bisnis — diiris per versi.

Gunakan label yang konsisten agar perbandingan mungkin:

```text
http_requests_total{service="checkout",version="v42",status="500"}
```

Kardinalitas adalah risiko nyata. Hindari user ID dan parameter permintaan tak terbatas sebagai label. Gunakan exemplar atau trace untuk debugging kardinalitas tinggi.

## Jaga pipeline-nya sederhana

Pengaturan yang bisa bekerja bisa kecil:

1. Build artefak imutabel.
2. Deploy ke kolam canary.
3. Jalankan smoke test.
4. Bandingkan metrik guardrail untuk jendela waktu tetap.
5. Promosikan atau rollback otomatis.
6. Hapus flag setelah rilis penuh.

Anda bisa mengimplementasikannya dengan pipeline CI, load balancer, dan satu kueri metrik. Service mesh menambah kemampuan, bukan sihir.

## Mode kegagalan yang umum

**Canary tanpa trafik.** Canary 1% pada layanan berlalu lintas rendah mungkin hanya melihat sepuluh permintaan. Tunggu signifikansi statistik atau gunakan feature flag dengan tes sintetis.

**Metrik yang mencampur versi.** Jika dasbor Anda mengagregasi semua instance, regresi canary tersembunyi di rata-rata. Selalu iris per versi.

**Flag yang tidak pernah mati.** Perlakukan flag basi sebagai bug. Laporkan flag yang lebih tua dari 90 hari.

**Rollback yang kehilangan data.** Migrasi harus kompatibel ke belakang. Tambahkan kolom sebelum dipakai; hapus kemudian.

## Mulai dari satu layanan

Pilih layanan dengan tes bagus dan metrik jelas. Tambahkan tahap canary, tetapkan tiga guardrail, dan latih rollback. Lalu perluas.

Progressive delivery bukan soal kecanggihan perkakas. Ia soal membuat paparan bisa dibalik dan berbasis bukti. Tim yang menguasainya mengurangi frekuensi dan durasi insiden — tanpa menambah roadmap platform.
