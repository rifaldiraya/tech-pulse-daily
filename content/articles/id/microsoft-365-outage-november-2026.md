---
title: "Gangguan Microsoft 365 Berlanjut ke Hari Kedua Sementara Pemulihan Merangkak"
slug: "microsoft-365-outage-november-2026"
description: "Outlook, Teams, SharePoint, dan Copilot masih dalam proses pemulihan setelah gangguan Microsoft 365 global yang dimulai hari Kamis. Penyebabnya kapasitas, bukan trafik — dan perbedaan itu penting."
category: "Komputasi Awan"
tags:
  - Microsoft 365
  - Outlook
  - Microsoft Teams
  - Keandalan Cloud
  - Respons Insiden
author: "TechPulse Admin"
publishedAt: "2026-11-13"
updatedAt: "2026-11-13"
featured: true
coverImage: "/images/articles/microsoft-365-outage-november-2026-cover.png"
coverImageAlt: "Ilustrasi awan retak dengan puing berjatuhan, dicetak biru dongker dan oranye di atas kertas"
readingTime: 7
draft: false
schemaType: NewsArticle
---

# Gangguan Microsoft 365 Berlanjut ke Hari Kedua Sementara Pemulihan Merangkak

Microsoft menghabiskan Jumat pagi merawat cloud produktivitasnya kembali sehat setelah gangguan yang melumpuhkan Outlook, Teams, SharePoint, Copilot, dan Defender XDR bagi pengguna di seluruh dunia. Gangguan dimulai Kamis sore waktu Amerika Serikat dan, saat Microsoft menerbitkan pembaruan pukul 08.05 ET Jumat, layanan sudah membaik — tetapi belum pulih.

"Kami melihat kemajuan pemulihan yang menggembirakan, dengan ketersediaan layanan dan performa pengiriman email membaik di makin banyak bagian infrastruktur Microsoft 365 yang terdampak," kata perusahaan dalam pembaruan statusnya, sambil memperingatkan bahwa "sebagian pengguna mungkin masih mengalami masalah intermiten selama tindakan pemulihan berlanjut."

Itu cara hati-hati untuk mengatakan insiden ini masih terbuka, sekitar sembilan belas jam setelah Microsoft pertama kali mengakuinya.

## Apa yang tumbang

Advisory Microsoft, dilacak sebagai insiden **MO1550821**, mencantumkan kegagalan konektivitas di sebagian besar suite:

| Layanan | Dampak yang dilaporkan |
| --- | --- |
| Exchange Online | Kegagalan konektivitas kotak surat, pengiriman tertunda |
| Microsoft Teams | Masalah masuk dan perpesanan |
| SharePoint Online | Kegagalan akses dan pemuatan |
| Microsoft 365 Copilot | Respons tidak tersedia atau terganggu |
| Microsoft Defender XDR | Masalah akses portal dan telemetri |

Downdetector juga mencatat lonjakan untuk Azure, OneDrive, dan Microsoft Store, meskipun advisory publik Microsoft berfokus pada produk kolaborasi dan keamanan. Pengguna di semua wilayah akhirnya terdampak; insiden dimulai dari laporan kotak surat di Amerika dan meluas dari sana.

Waktunya sangat tidak menguntungkan. Gangguan hari Kamis jatuh di tengah hari kerja Amerika Utara dan malam hari di Eropa serta Asia, sehingga gelombang keluhan pertama datang dari bisnis, sekolah, dan instansi publik secara bersamaan. Reuters melaporkan gangguan itu menyebar ke perusahaan dan layanan pemerintah di seluruh dunia.

## Masalah kapasitas, bukan masalah trafik

Bagian paling menarik dari insiden ini adalah diagnosisnya.

Penjelasan pertama Microsoft adalah beban infrastruktur yang meningkat di banyak wilayah. Beberapa jam kemudian perusahaan mengoreksi diri: beban itu bukan disebabkan lebih banyak orang memakai layanan, melainkan karena server menghilang.

"Kami menentukan bahwa beban yang meningkat bukan didorong oleh kenaikan trafik, tetapi oleh sejumlah server yang tiba-tiba tidak tersedia; membebani infrastruktur yang tersisa," kata Microsoft.

Dengan kata lain, permintaan relatif stabil sementara pasokan turun. Mesin yang tersisa menyerap pekerjaan, proses intinya kewalahan, dan kapasitas turun lebih jauh lagi. Microsoft menghentikan semua deployment, mengalihkan trafik ke jalur alternatif, memulai ulang server yang terdampak, dan mempertimbangkan mengembalikan sejumlah kecil perubahan konfigurasi terbaru untuk mempercepat pemulihan.

Bagi siapa pun yang mengoperasikan sistem terdistribusi, urutan itu akrab dan tidak menyenangkan. Kehilangan kapasitas lebih sulit dikelola daripada lonjakan trafik, karena tuas biasa — pembatasan laju, pelepasan beban, penskalaan keluar — mengasumsikan ada tempat sehat untuk melakukan penskalaan. Ketika node hilang secara massal, control plane yang seharusnya menggantikannya bisa jadi justru yang sedang kesulitan.

Email memperburuknya. Exchange mengantrekan pesan ketika server kotak surat tidak bisa dijangkau, dan antrean itu tumbuh lebih cepat daripada terkuras. Untuk menghindari membuang surat selama penumpukan, Microsoft memperpanjang jendela timeout pengiriman menjadi 48 jam. Pengguna melaporkan pesan yang sebelumnya tertunda tiba terlambat beberapa jam, secara bergelombang.

## Kronologi sejauh ini

- **Kamis, 09.45 ET** — Insiden Teams terpisah (TM1550488) mengganggu perpesanan di Amerika Utara dan Selatan; Microsoft mengaitkannya dengan perebutan sumber daya dan menyelesaikannya pukul 10.53 ET.
- **Kamis, 13.26 ET** — Insiden Microsoft 365 MO1550821 dimulai. Outlook, Teams, SharePoint, Copilot, dan Defender XDR melaporkan kegagalan konektivitas.
- **Kamis malam** — Microsoft melacak masalahnya ke server yang tiba-tiba tidak tersedia, menghentikan deployment, dan mulai mengembalikan mesin ke layanan.
- **Jumat, 08.05 ET** — Microsoft melaporkan "kemajuan pemulihan yang menggembirakan" tetapi menyatakan masalah intermiten masih ada dan antrean email masih terkuras.

Microsoft belum menyatakan apakah kedua insiden hari Kamis punya penyebab sama. Pertanyaan itu layak diikuti: dua kegagalan independen di hari yang sama adalah nasib buruk, sementara dependensi bersama adalah temuan arsitektural.

## Mengapa ini terus terjadi pada cloud produktivitas

Gangguan SaaS berskala besar jarang disebabkan satu fitur yang rusak. Penyebabnya dependensi bersama — identitas, penyimpanan, jaringan, pipeline deployment — dan fakta bahwa tindakan pemulihan itu sendiri memakan kapasitas.

Tiga pola berulang dalam insiden seperti ini:

1. **Radius ledakannya adalah produknya.** Microsoft 365 bukan satu layanan. Ia puluhan layanan yang berbagi lapisan autentikasi, direktori, dan penyimpanan. Ketika lapisan itu goyah, pelanggan mengalaminya sebagai "semuanya tumbang."
2. **Pemulihan adalah beban.** Memulai ulang ribuan server, memutar ulang antrean, dan menyambungkan kembali klien semuanya menciptakan pekerjaan. Sistem yang gagal karena beban sering gagal lagi selama perbaikan.
3. **Status page hidup di cloud yang sama.** Tempat pelanggan mencari tahu apa yang rusak bisa terdampak oleh gangguan yang sedang digambarkannya. Organisasi yang hanya mengandalkan status page vendor untuk kesadaran situasional jadi rentan.

## Yang sebaiknya dilakukan tim selama layanan masih menurun

Jika organisasi Anda masih melihat kegagalan intermiten, tahan keinginan untuk segera mengubah sesuatu. Beberapa langkah praktis:

- **Biarkan logika retry apa adanya.** Retry dari klien melipatgandakan tekanan pada layanan yang sedang pulih. Jika Anda punya retry storm terkonfigurasi, sekaranglah saatnya memastikan backoff dan jitter benar-benar bekerja.
- **Jangan mengosongkan antrean email lokal.** Antrean sedang menyelamatkan pesan. Mengosongkannya secara manual menghancurkan bukti dan suratnya.
- **Awasi dependensi yang terlupakan.** Conditional Access, telemetri Defender, konektor Copilot, dan alat pencadangan pihak ketiga semuanya melakukan autentikasi terhadap tenant yang sama. Telemetri keamanan yang menurun selama gangguan adalah risiko tersendiri.
- **Berkomunikasi di luar stack yang terdampak.** Gunakan kanal Anda sendiri untuk pembaruan internal. Jika komunikasi insiden Anda berjalan di Teams, itu bagian dari gangguannya.
- **Tulis kronologinya sekarang.** Waktu, gejala, layanan terdampak, dan keputusan yang Anda ambil. Ingatan tentang insiden memudar dalam sehari.

## Apa yang masih belum terjawab

Microsoft belum menerbitkan akar masalah, dan belum menjelaskan apa yang membuat server tidak tersedia sejak awal — perangkat keras, dorongan konfigurasi yang buruk, gangguan control plane, atau hal lain. Perusahaan juga belum memastikan kapan layanan penuh pulih, hanya bahwa pemulihannya bertahap.

Sampai saat itu, ringkasan jujurnya begini: cloud Microsoft sedang pulih, perlahan, dan pertanyaan rekayasa yang menarik bukanlah mengapa ia rusak, melainkan mengapa kehilangan sekumpulan server cukup untuk membebani sisa armadanya.
