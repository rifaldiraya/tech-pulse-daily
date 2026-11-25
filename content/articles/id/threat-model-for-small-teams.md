---
title: "Threat Model untuk Tim Rekayasa Kecil"
slug: "threat-model-for-small-teams"
description: "Proses threat modelling yang ringan dan bisa diulang untuk tim tanpa departemen keamanan khusus — dengan contoh nyata dan templat satu halaman."
category: "Keamanan Siber"
tags:
  - Threat Modeling
  - AppSec
  - STRIDE
  - Risiko
author: "TechPulse Admin"
publishedAt: "2026-10-06"
updatedAt: "2026-10-07"
coverImage: "/images/articles/threat-model-for-small-teams.png"
coverImageAlt: "Threat model di papan tulis dengan aset, aktor, dan mitigasi"
readingTime: 7
draft: false
---

# Threat Model untuk Tim Rekayasa Kecil

Threat modelling punya reputasi berat: berminggu-minggu workshop, diagram raksasa, dan dokumen yang tak pernah dibaca lagi. Tim kecil tidak mampu membayar itu, dan mereka tidak membutuhkannya.

Threat model yang berguna bisa dibuat dalam sembilan puluh menit dan ditinjau setiap kuartal. Tujuannya bukan menghitung setiap kemungkinan serangan. Tujuannya membuat asumsi keamanan tim menjadi eksplisit.

## Definisikan sistemnya dalam satu halaman

Mulai dari diagram sederhana: pengguna, titik masuk, layanan, penyimpanan data, dan dependensi eksternal. Sertakan batas kepercayaan — tempat data atau kendali berpindah dari satu pihak ke pihak lain.

Untuk setiap elemen, catat:

- Apa fungsinya.
- Siapa yang bisa mencapainya.
- Data apa yang ditanganinya.
- Apa yang terjadi jika ia gagal.

Jaga diagramnya jujur. Jika sebuah layanan punya endpoint admin yang terekspos ke internet, gambarlah.

## Ajukan empat pertanyaan

Kerangka klasiknya masih titik awal terbaik:

1. Apa yang sedang kita bangun?
2. Apa yang bisa salah?
3. Apa yang akan kita lakukan tentang itu?
4. Apakah kita melakukannya dengan baik?

Pertanyaan kedua adalah tempat prompt terstruktur membantu. STRIDE adalah daftar periksa praktis:

| Ancaman | Pertanyaan | Contoh |
| --- | --- | --- |
| Spoofing | Bisakah seseorang berpura-pura menjadi identitas lain? | Cookie sesi dicuri |
| Tampering | Bisakah data diubah saat transit atau saat diam? | Payload webhook tanpa tanda tangan |
| Repudiation | Bisakah suatu tindakan disangkal kemudian? | Log audit hilang |
| Pengungkapan informasi | Bisakah data bocor? | Pesan error terlalu detail |
| Denial of service | Bisakah ketersediaan diturunkan? | Endpoint kueri tanpa batas |
| Eskalasi hak istimewa | Bisakah pengguna mendapat akses lebih? | Pemeriksaan otorisasi hilang |

Tidak setiap kategori berlaku untuk setiap komponen. Nilainya ada pada percakapannya, bukan tabelnya.

## Contoh nyata: fitur unggah file

**Aset:** file pengguna, hasil pemindaian malware, kredensial penyimpanan, metadata file.

**Aktor:** pengguna terautentikasi, pengunjung anonim, administrator, layanan pemindai eksternal.

**Batas kepercayaan:** browser ke API, API ke object storage, API ke pemindai, pemindai ke callback API.

Ancaman dan mitigasi:

1. **Unggahan file berbahaya.** Validasi tipe konten, batasi ukuran, pindai secara asinkron, simpan di luar web root, sajikan dengan `Content-Disposition: attachment` bila sesuai.
2. **Path traversal.** Jangan pernah membangun kunci penyimpanan dari input pengguna; gunakan pengenal yang dihasilkan.
3. **Akses tidak sah.** Periksa kepemilikan pada setiap unduhan, bukan hanya di UI.
4. **Pemalsuan callback pemindai.** Tandatangani callback dan verifikasi tanda tangan dengan secret yang dirotasi.
5. **Penyimpanan penuh.** Terapkan kuota per pengguna dan kebijakan retensi.
6. **Kebocoran metadata.** Hapus data EXIF kecuali ada alasan produk untuk menyimpannya.

Setiap mitigasi harus punya pemilik dan tes. "Validasi tipe konten" belum selesai sampai ada tes yang membuktikannya.

> Threat model tanpa tes adalah daftar keinginan dengan format lebih rapi.

## Prioritaskan dengan kemungkinan dan dampak

Matriks 3×3 sederhana cukup untuk sebagian besar tim. Nilai setiap ancaman secara kualitatif, lalu pilih respons:

- **Mitigasi:** kurangi kemungkinan atau dampak.
- **Transfer:** asuransi atau kontrol pihak ketiga.
- **Hindari:** hapus fiturnya atau paparannya.
- **Terima:** dokumentasikan risikonya dan tinjau kembali.

Penerimaan itu sah, tetapi harus eksplisit. Risiko diterima yang tidak terdokumentasi tidak bisa dibedakan dari kelalaian.

## Pemicu tinjauan, bukan hanya tanggal

Tinjauan kuartalan berguna, tetapi perubahan tertentu harus memicu tinjauan segera:

- Endpoint publik baru.
- Integrasi pihak ketiga baru.
- Perubahan pada autentikasi atau otorisasi.
- Kategori data baru, terutama data pribadi atau pembayaran.
- Perubahan arsitektur yang memindahkan batas kepercayaan.

Tambahkan pemicu ini ke templat pull request. Tinjauan keamanan menjadi bagian dari pengiriman alih-alih seremoni terpisah.

## Jaga artefaknya tetap hidup

Simpan threat model di samping kode, dalam Markdown, dan tautkan dari README layanan. Perbarui ketika desainnya berubah.

Templat minimal:

```markdown
# Threat model: <service>

## Tujuan
## Data yang ditangani
## Batas kepercayaan
## Ancaman
| Ancaman | Kemungkinan | Dampak | Mitigasi | Pemilik | Tes |
## Risiko yang diterima
## Riwayat tinjauan
```

Tabelnya harus cukup pendek untuk dibaca dalam lima menit. Jika tumbuh melebihi itu, pecah per komponen.

## Ukur apakah ia membantu

Lacak jumlah ancaman dengan mitigasi terverifikasi, waktu dari identifikasi ke perbaikan, dan proporsi perubahan yang memicu tinjauan. Ini lebih bermakna daripada jumlah workshop yang diadakan.

Threat modelling bukan deliverable tim keamanan. Ia kebiasaan desain: pahami apa yang Anda bangun, tanyakan apa yang bisa salah, dan buktikan bahwa respons Anda bekerja. Tim kecil bisa melakukannya dengan baik justru karena sistemnya cukup kecil untuk dideskripsikan secara jujur.
