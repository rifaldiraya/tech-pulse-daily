---
title: "Troubleshooting Performa Linux dengan Alat yang Tepat"
slug: "linux-performance-troubleshooting"
description: "Pendekatan tenang dan sistematis untuk mendiagnosis sistem Linux yang lambat memakai load average, pressure stall, metrik per proses, dan tracing bertarget."
category: "Linux"
tags:
  - Linux
  - Performa
  - Troubleshooting
  - Observabilitas
author: "TechPulse Admin"
publishedAt: "2026-10-27"
updatedAt: "2026-10-28"
coverImage: "/images/articles/linux-performance-troubleshooting.png"
coverImageAlt: "Terminal menampilkan metrik performa sistem"
readingTime: 8
draft: false
---

# Troubleshooting Performa Linux dengan Alat yang Tepat

Insiden performa memberi hadiah pada sikap menahan diri. Nalurinya adalah membuka profiler dan menatap flame graph, tetapi sebagian besar sistem yang lambat dibatasi oleh sesuatu yang jauh lebih biasa: disk penuh, kebocoran memori, tetangga berisik, atau layanan yang menunggu dependensi.

Metode sistematis mengalahkan kefasihan alat. Metode USE — utilisasi, saturasi, error — memberi Anda satu.

## Mulai dari bentuk masalahnya

Ajukan tiga pertanyaan sebelum menjalankan apa pun:

1. Apakah seluruh sistem lambat, atau satu beban kerja?
2. Apakah mulai pada waktu tertentu, atau memburuk bertahap?
3. Apakah terbatas pada CPU, memori, disk, atau jaringan?

`uptime` dan `vmstat` memberi orientasi cepat.

```bash
uptime
vmstat 1 5
```

Load average menghitung tugas yang bisa dijalankan dan yang tak terinterupsi. Beban 8 pada mesin empat inti bisa wajar jika berumur pendek, dan mengkhawatirkan jika bertahan. Tugas tak terinterupsi sering menandakan penantian disk atau jaringan, bukan permintaan CPU.

## Periksa pressure, bukan hanya utilisasi

Utilisasi memberi tahu seberapa sibuk sebuah sumber daya. Pressure memberi tahu apakah tugas benar-benar tersendat. Linux mengekspos pressure stall information (PSI):

```bash
cat /proc/pressure/cpu
cat /proc/pressure/memory
cat /proc/pressure/io
```

Baris `some avg10` menunjukkan persentase waktu setidaknya satu tugas tersendat. CPU di 90% dengan pressure rendah bisa sehat. Disk di 40% utilisasi dengan pressure I/O tinggi tidak.

> Utilisasi tinggi adalah fakta. Pressure tinggi adalah gejala.

## Memori: pisahkan caching dari kebocoran

Linux memakai memori bebas untuk page cache, itulah sebab `free -h` yang menunjukkan sedikit memori "free" itu normal. Lihat `available` sebagai gantinya.

```bash
free -h
cat /proc/meminfo | grep -E "MemAvailable|Dirty|Writeback"
```

Jika memori tersedia menyusut dan aktivitas swap naik, cari konsumennya:

```bash
ps -eo pid,comm,rss,pmem --sort=-rss | head -15
```

RSS bisa melebih-lebihkan memori bersama, jadi konfirmasi dengan `smem` jika tersedia. Untuk kebocoran yang dicurigai, ambil sampel dari waktu ke waktu alih-alih memercayai satu cuplikan.

## Disk dan sistem berkas

Masalah I/O sering tampak seperti masalah aplikasi. Periksa latensi dan kedalaman antrean:

```bash
iostat -xz 1 5
df -h
df -i
```

Kolom kuncinya adalah `r_await`, `w_await`, dan `aqu-sz`. Await yang naik dengan antrean penuh menunjuk ke perangkat tersaturasi. Periksa juga kehabisan inode: sistem berkas bisa punya ruang bebas tanpa inode bebas.

Jika sebuah proses menulis jauh lebih banyak dari perkiraan, periksa berkas yang terbuka:

```bash
lsof -p <pid> | sort -k7 -n | tail
```

## Jaringan

Mulai dari status soket dan error antarmuka:

```bash
ss -s
ip -s link
ss -tanp | awk 'NR>1 {print $1}' | sort | uniq -c
```

Jumlah `TIME_WAIT` besar biasanya normal untuk server web sibuk. Jumlah `CLOSE_WAIT` yang tumbuh sering berarti aplikasi tidak menutup soketnya. Paket hilang dan retransmisi terlihat di `nstat` atau `ss -ti`.

Untuk masalah DNS, ukur waktu resolusi secara terpisah. Resolver yang lambat bisa membuat setiap panggilan hulu tampak lambat.

## CPU: temukan konsumen sebenarnya

```bash
top -H -b -n 1 | head -30
pidstat -u -p ALL 1 5
```

Tampilan per thread penting untuk runtime dengan worker pool. Jika satu thread penuh dan yang lain menganggur, Anda mungkin punya event loop terblokir atau kontensi lock alih-alih kapasitas kurang.

Untuk lonjakan berumur pendek, gunakan `perf top` atau profiler sampling. Untuk produksi, pilih profiler berkelanjutan dengan overhead rendah alih-alih debugging ad hoc.

## Lacak batas yang Anda curigai

Ketika metrik sistem tampak sehat tetapi permintaan lambat, lacak aplikasinya. Span OpenTelemetry menyingkap apakah waktunya habis di basis data, API eksternal, atau kode Anda sendiri.

```bash
strace -f -c -p <pid>
```

`strace` kuat dan invasif; gunakan sebentar dan jangan pernah sebagai kebiasaan produksi permanen. Pasang dengan timeout dan tangkap ringkasannya, lalu lepaskan.

## Daftar periksa troubleshooting

| Lapisan | Pemeriksaan pertama | Eskalasi ke |
| --- | --- | --- |
| CPU | `vmstat`, PSI | `perf`, profiler |
| Memori | `free`, RSS `ps` | heap dump, `smem` |
| Disk | `iostat`, `df -i` | `lsof`, pelacakan sistem berkas |
| Jaringan | `ss`, `nstat` | tangkapan paket, waktu DNS |
| Aplikasi | log, trace | profiler, debugger |

## Perbaiki penyebabnya, lalu celah pemantauannya

Setelah insiden, tanyakan mengapa sinyalnya tidak jelas lebih awal. Tambahkan metrik yang hilang, beri peringatan pada pressure alih-alih utilisasi mentah, dan dokumentasikan jalur diagnostiknya. Alat troubleshooting terbaik adalah sistem yang bisa Anda amati sebelum ia gagal.

Linux memberi Anda visibilitas luar biasa. Disiplinnya adalah memilih rangkaian alat terkecil yang menjawab pertanyaan di depan Anda.
