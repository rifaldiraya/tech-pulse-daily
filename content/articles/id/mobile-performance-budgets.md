---
title: "Anggaran Performa Mobile yang Bertahan di Perangkat Nyata"
slug: "mobile-performance-budgets"
description: "Tetapkan anggaran untuk startup, rendering, jaringan, dan memori yang mencerminkan perangkat kelas menengah — lalu tegakkan di CI sebelum pengguna menyadarinya."
category: "Teknologi Mobile"
tags:
  - Performa Mobile
  - Android
  - iOS
  - Core Web Vitals
author: "TechPulse Admin"
publishedAt: "2026-10-21"
updatedAt: "2026-10-22"
coverImage: "/images/articles/mobile-performance-budgets.png"
coverImageAlt: "Ponsel dengan garis waktu performa dan penanda anggaran"
readingTime: 7
draft: false
---

# Anggaran Performa Mobile yang Bertahan di Perangkat Nyata

Anggaran performa sering gagal karena ditetapkan pada perangkat yang salah. Ponsel flagship di Wi-Fi kantor membuat hampir semua aplikasi terasa cepat. Anggaran yang penting adalah yang diukur pada perangkat keras kelas menengah dan jaringan padat yang benar-benar dimiliki pengguna Anda.

## Pilih perangkat referensi, bukan rata-rata

Rata-rata menyembunyikan ekornya. Pilih perangkat referensi konkret untuk setiap platform dan pertahankan selama setahun:

- Ponsel Android kelas menengah dengan RAM 4–6 GB dan layar 60 Hz.
- iPhone lama yang didukung versi OS minimum Anda.
- Profil jaringan terbatas yang mencerminkan data seluler.

Dokumentasikan perangkat, versi OS, dan prosedur pengujiannya. Anggaran tanpa referensi hanyalah opini.

## Anggarkan tonggak yang terlihat pengguna

Startup bukan satu angka. Pecah menjadi tonggak yang bisa dirasakan pengguna:

| Tonggak | Target | Mengapa penting |
| --- | --- | --- |
| Frame pertama | < 400 ms | Memastikan aplikasi merespons |
| Shell interaktif | < 1,5 dtk | Navigasi menjadi bisa dipakai |
| Konten dari cache | < 2 dtk | Pengguna berulang melihat nilai |
| Konten segar | < 3 dtk | Data bergantung jaringan tiba |
| Scroll tanpa jank | 95% frame < 16 ms | Scroll terasa native |

Targetnya bervariasi per produk, tetapi strukturnya tidak. Ukur setiap tonggak secara terpisah agar regresi menunjuk ke penyebabnya.

## Startup sebagian besar adalah I/O dan inisialisasi

Cold start sering menghabiskan lebih banyak waktu memuat konfigurasi, membuka basis data, dan menginisialisasi SDK daripada merender layar pertama. Audit apa yang berjalan sebelum frame pertama.

- Tunda inisialisasi analitik dan pelaporan crash.
- Muat modul fitur secara lazy.
- Hindari pembacaan disk sinkron di thread utama.
- Cache state terakhir yang diketahui baik.
- Hapus panggilan jaringan duplikat dari SDK yang bersaing.

Di Android, gunakan Macrobenchmark dan StartupTimingMetric. Di iOS, gunakan template App Launch di Instruments. Di web, ukur dengan WebPageTest dan real-user monitoring.

```kotlin
@get:Rule
val benchmarkRule = MacrobenchmarkRule()

@Test
fun coldStartup() = benchmarkRule.measureRepeated(
    packageName = "com.example.app",
    metrics = listOf(StartupTimingMetric()),
    iterations = 10,
    startupMode = StartupMode.COLD,
) {
    pressHome()
    startActivityAndWait()
}
```

## JavaScript dan pekerjaan thread utama

Untuk React Native dan web view, thread JS adalah hambatan umum. Tugas panjang memblokir input dan animasi. Jaga setiap tugas di bawah 50 ms dan pindahkan parsing berat dari jalur kritis.

Aturan praktis:

1. Parse JSON besar di worker atau modul native.
2. Virtualisasikan daftar; jangan render ratusan baris.
3. Memoisasi selektor mahal, tetapi ukur sebelum mengoptimalkan.
4. Hindari layout thrashing dengan mengelompokkan baca dan tulis.
5. Gunakan animasi berbasis native untuk gestur.

## Gambar biasanya menjadi muatan terbesar

Satu gambar hero yang tidak dioptimalkan bisa melebihi seluruh bundel JavaScript. Sajikan ukuran responsif, format modern, dan dimensi eksplisit.

```html
<img
  src="/hero-640.avif"
  srcset="/hero-640.avif 640w, /hero-1280.avif 1280w"
  sizes="(max-width: 640px) 100vw, 640px"
  width="1280"
  height="720"
  alt="Dasbor produk"
  loading="lazy"
  decoding="async"
/>
```

Jangan lazy-load gambar viewport pertama. Tetapi cadangkan ruangnya agar tidak terjadi pergeseran tata letak.

## Anggaran memori mencegah crash diam-diam

Tekanan memori jarang menghasilkan error yang bersih. Ia menghasilkan penghentian latar belakang, jank, dan pembunuhan oleh OS. Tetapkan anggaran untuk memori kondisi stabil dan uji sesi panjang.

Amati:

- Cache gambar tanpa pengusiran.
- Listener dan observer yang tidak pernah dilepas.
- Array peristiwa analitik yang tumbuh.
- Graf objek besar yang ditahan closure.

## Tegakkan anggaran di CI

Anggaran yang tidak ditegakkan hanyalah harapan. Tambahkan job performa yang gagal saat terjadi regresi:

```yaml
performance:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - run: ./gradlew macrobenchmark
    - run: ./scripts/check-budgets.ts --baseline budgets.json
```

Izinkan variansi kecil untuk mesin CI yang berisik, dan wajibkan persetujuan eksplisit untuk menaikkan anggaran. Buat diff-nya terlihat di pull request.

> Regresi performa harus sama terlihatnya dengan unit test yang gagal.

## Pantau pengguna nyata

Tes lab menangkap regresi; pemantauan pengguna nyata menangkap distribusinya. Lacak persentil startup berdasarkan kelas perangkat, jenis jaringan, dan versi aplikasi. p95 yang berlipat dua sementara mediannya datar biasanya berarti kelas perangkat atau wilayah tertentu sedang menderita.

Pasang peringatan pada metrik yang berpusat pada pengguna: tingkat startup lambat, tingkat ANR, frame beku, dan sesi tanpa crash. Pasangkan dengan penanda rilis agar Anda bisa menghubungkan perubahan dengan hasilnya.

## Anggaran adalah keputusan produk

Pekerjaan performa bersaing dengan fitur. Anggaran membuat trade-off-nya eksplisit: rilis ini boleh menambah 100 KB JavaScript, atau mempertahankan target startup. Tim yang menuliskan trade-off itu membuat keputusan lebih baik daripada tim yang menemukannya di ulasan App Store.

Mulai dari satu perangkat referensi, empat tonggak, dan satu pemeriksaan CI. Perluas hanya setelah dasarnya stabil.
