---
title: "SAP Konfirmasi Insiden Keamanan Setelah Peretas Mengubah Kode Sumber di GitHub"
slug: "sap-project-granite-source-code-breach"
description: "SAP menyelidiki insiden setelah peretas dilaporkan memakai token GitHub karyawan yang dicuri untuk menyalin dan mengubah kode sumber. Perusahaan menyatakan data pelanggan tidak diakses, tetapi cakupan dan integritas perangkat lunak yang dikirim masih belum jelas."
category: "Keamanan Siber"
tags:
  - SAP
  - GitHub
  - Keamanan Rantai Pasok
  - Kode Sumber
  - Project Granite
  - Serangan Siber
author: "TechPulse Admin"
publishedAt: "2026-12-01"
featured: true
coverImage: "/images/articles/sap-project-granite-source-code-breach.png"
coverImageAlt: "Infografis editorial di atas kertas grid yang menampilkan SAP Project Granite, linimasa insiden 26 November sampai 1 Desember, serta statistik 99 dari 100 perusahaan terbesar, 300 juta pelanggan, dan 110.000 karyawan"
readingTime: 9
draft: false
schemaType: NewsArticle
---

# SAP Konfirmasi Insiden Keamanan Setelah Peretas Mengubah Kode Sumber di GitHub

SAP memastikan sedang menyelidiki insiden keamanan setelah peretas dilaporkan memakai token autentikasi karyawan yang dicuri untuk menyalin dan mengubah kode sumber di lingkungan GitHub perusahaan. Raksasa perangkat lunak yang berbasis di Walldorf, Jerman, itu menyatakan penyelidikannya belum menemukan bukti akses ke data bisnis pelanggan. Perusahaan tidak menyebut repositori mana yang terdampak, bagaimana token itu diperoleh, atau apakah kode yang diubah sempat mencapai sesuatu yang benar-benar dijalankan pelanggan.

Pengungkapan ini menutup sepekan yang dimulai dengan laporan majalah Jerman dan berakhir dengan konfirmasi dari perusahaan perangkat lunak terbesar di Jerman — secukupnya saja untuk membuat pertanyaan yang belum terjawab justru makin tajam. Bagi organisasi yang menjalankan SAP untuk keuangan, pengadaan, penggajian, dan rantai pasok, isu pentingnya bukan apakah catatan pelanggan dicuri. Isunya adalah apakah kode yang menjadi sandaran mereka masih bisa dipercaya.

## Apa yang sudah dikonfirmasi, dan apa yang baru dilaporkan

Der Spiegel melaporkan pada 26 November, mengutip memo internal SAP dan sumber di dalam perusahaan, bahwa insiden ini dilacak secara internal sebagai **"Project Granite"** dan karyawan diminta tidak membicarakannya. Menurut laporan itu, penyerang memperoleh token autentikasi karyawan dan memakainya untuk menyalin serta mengubah kode sumber yang tersimpan di GitHub. Sumber majalah tersebut juga menduga alat AI mungkin ikut membantu serangan; SAP belum mengonfirmasi detail itu.

Pernyataan resmi SAP, yang diberikan kepada BleepingComputer, SecurityWeek, dan media lain pada 27 November, sengaja dibuat sempit:

> "SAP telah mengidentifikasi aktivitas mencurigakan dan segera menerapkan langkah-langkah yang diperlukan untuk melindungi pelanggan dan menjaga keamanan layanan kami. Berdasarkan penyelidikan kami hingga saat ini, kami tidak menemukan bukti akses tidak sah ke data bisnis pelanggan."

Kantor berita Jerman DPA, yang meninjau komunikasi internal SAP, melaporkan bahwa aktivitas mencurigakan itu teridentifikasi di dalam GitHub. Handelsblatt melangkah lebih jauh: SAP mengganti kunci penandatanganan, membatasi akses ke GitHub, dan menghentikan sementara operasi pengembangan otomatis selama penyelidikan. SAP menolak mengonfirmasi langkah-langkah itu atau menjelaskan lingkungan mana yang terlibat.

| Klaim | Status | Sumber |
| --- | --- | --- |
| Penyerang mengakses lingkungan GitHub SAP | Dilaporkan, tidak dibantah | Der Spiegel, DPA |
| Token karyawan dicuri lalu dipakai menyalin dan mengubah kode sumber | Dilaporkan; SAP belum merinci mekanismenya | Der Spiegel, SecurityWeek |
| Data bisnis pelanggan diakses | Tidak ada bukti, menurut SAP | Pernyataan SAP |
| Kunci penandatanganan diganti | Dilaporkan; belum dikonfirmasi publik oleh SAP | Handelsblatt |
| Akses GitHub dibatasi dan pengembangan otomatis dihentikan | Dilaporkan; belum dikonfirmasi publik | Handelsblatt |
| Alat AI dipakai dalam serangan | Belum terkonfirmasi | Sumber Der Spiegel |
| Kode yang diubah mencapai pelanggan | Tidak ada bukti ke arah mana pun | — |

Dibaca bersama, catatan publik itu hanya mendukung satu kesimpulan sempit: penyerang yang tidak dikenal masuk ke perkakas pengembangan SAP, dan kode sumber diubah. Hampir semua hal di luarnya — repositori, lama akses, motif, identitas penyerang, dan luas dampaknya — masih merupakan inferensi.

## Mengapa token GitHub adalah kredensial rantai pasok

Token GitHub bukan kata sandi untuk sebuah situs web. Tergantung cakupannya, token bisa membaca repositori privat, mendorong commit, membuka dan menggabungkan pull request, mengubah alur kerja CI, menerbitkan paket, dan membaca secret organisasi. Token melewati autentikasi multifaktor interaktif secara desain, karena otomasi tidak bisa menekan security key. Itulah yang membuatnya berharga.

Pencurian kredensial pengembang bukan masalah baru, tetapi skalanya sudah berubah. Pada awal November, peneliti melaporkan kampanye yang membajak ribuan akun GitHub untuk menanam pencuri kredensial di pipeline integrasi berkelanjutan pada lebih dari 1.800 repositori, menurut The Hacker News. Pada pekan yang sama dengan pengungkapan SAP, 1Password mengonfirmasi bahwa peretas membobol akun GitHub seorang karyawan dan menyalin data pelanggan dalam jumlah terbatas. Ini insiden yang terpisah, tetapi menggambarkan perimeter yang sama: identitas dan token yang berada di antara kode sumber dan sistem build.

Bagi perusahaan seperti SAP, perimeter itu lebih penting daripada kebanyakan organisasi. Organisasi GitHub-nya bukan halaman pemasaran. Di sana ada alat pengembang, aplikasi contoh, proyek sumber terbuka, dan dalam sebagian kasus kode yang menjadi masukan produk komersial. Perusahaan belum mengatakan apakah repositori yang diubah bersifat publik atau privat. Perbedaan itu menentukan apakah insiden ini hanya memalukan atau benar-benar menjadi risiko distribusi.

## Tanda tangan membuktikan siapa yang menandatangani, bukan apa yang ditandatangani

Respons yang paling berkonsekuensi adalah penggantian kunci penandatanganan. Tanda tangan digital memungkinkan pelanggan memverifikasi bahwa sebuah artefak berasal dari vendor dan tidak berubah sejak ditandatangani. Tanda tangan tidak membuktikan bahwa kode itu bersih sebelum upacara penandatanganan. Jika penyerang bisa mengubah kode sumber atau pipeline build di hulu, biner yang dihasilkan tetap bisa membawa tanda tangan vendor yang sah.

Itulah pelajaran dari SolarWinds pada 2020, ketika penyerang membobol sistem build dan mengirim pembaruan bertanda tangan yang berisi backdoor. SolarWinds kemudian memperkirakan kurang dari 18.000 pelanggan mungkin telah memasang versi Orion yang terdampak. Paralel itu bukan bukti bahwa SAP mengalami nasib yang sama. Ia adalah pengingat bahwa penandatanganan kode adalah kontrol atas pengiriman, bukan atas pengembangan.

Merotasi kunci adalah penanganan yang masuk akal ketika lingkungan pengembangan dicurigai. Rotasi memaksa kepercayaan dibangun ulang dan membatasi nilai apa pun yang mungkin telah ditandatangani penyerang. Rotasi juga mengganggu: pelanggan dan mitra mungkin perlu memperbarui penyimpanan kepercayaan, pin paket, dan alat verifikasi. Onapsis, yang mengkhususkan diri pada keamanan SAP, menyarankan pelanggan memantau komunikasi SAP tentang perubahan kunci penandatanganan atau sertifikat, dan memverifikasi tanda tangan hanya melalui kanal resmi SAP.

SAP belum mengatakan apakah kuncinya terekspos atau dirotasi sebagai tindakan pencegahan. Keduanya situasi yang sangat berbeda, dan keheningan perusahaan soal ini adalah celah terpenting dalam catatan publik.

## Yang perlu dilakukan pelanggan sekarang

Belum ada kompromi pelanggan yang terkonfirmasi, dan panik bukan kontrol keamanan. Pekerjaan praktisnya adalah soal provenans: mengetahui apa yang Anda jalankan, dari mana asalnya, dan apakah masih bisa diverifikasi.

Onapsis menerbitkan lima rekomendasi untuk pelanggan SAP:

1. **Gunakan hanya perangkat lunak SAP dari kanal resmi.** Hindari cermin pihak ketiga dan sumber paket tidak resmi.
2. **Verifikasi tanda tangan melalui kanal SAP.** Pantau pemberitahuan tentang perubahan kunci penandatanganan atau sertifikat.
3. **Pin pustaka SAP dan perkakas build ke versi stabil.** Jangan biarkan build mengambil "terbaru" selama investigasi integritas masih berjalan.
4. **Jangan biarkan alat CI/CD memperbarui perangkat lunak tanpa pengawasan.** Pembaruan dependensi otomatis memang nyaman sampai hulu menjadi mencurigakan.
5. **Hentikan pembaruan pengiriman otomatis untuk paket SAP** seperti Dependabot atau Renovate, dan wajibkan tinjauan manual sebelum pembaruan diterapkan.

Tiga langkah lain menyusul dari sifat insiden ini:

- **Inventarisasi estate SAP Anda.** Produk, versi, dan kanal pengiriman mana yang dipakai? Tim mana yang membangun dari repositori GitHub SAP, fork, atau paket cermin? Anda tidak bisa menilai paparan terhadap repositori yang belum Anda daftar.
- **Tinjau kebersihan identitas pengembang.** Jika organisasi Anda mencerminkan atau berkontribusi ke repositori terkait SAP, periksa log audit GitHub untuk penggunaan token tak terduga, cabut token yang tidak terpakai, perpendek masa hidup token, dan utamakan kredensial berbutir halus dengan cakupan repositori alih-alih personal access token klasik.
- **Perlakukan biner terkait SAP yang tidak diminta sebagai mencurigakan.** Verifikasi checksum dan tanda tangan, lalu eskalasikan apa pun yang datang di luar kanal SAP normal ke tim keamanan.

Kelompok pengguna SAP berbahasa Jerman, DSAG, meminta SAP menyelidiki secara menyeluruh dan mengungkap temuan untuk setiap produk yang berpotensi terdampak. Ketuanya, Thomas Henzler, berargumen bahwa keamanan perangkat lunak yang dijalankan pelanggan sama pentingnya dengan perlindungan data bisnis mereka. Itu standar yang tepat. "Data pelanggan tidak diakses" menjawab pertanyaan yang lebih sempit daripada "apakah perangkat lunaknya utuh?"

## Pertanyaan soal AI

Sumber Der Spiegel mengatakan penyerang mungkin memakai sistem AI untuk membantu. SAP belum mengonfirmasi, dan belum ada bukti teknis yang dipublikasikan. Perlakukan klaim itu sebagai belum terkonfirmasi.

Namun klaim itu konsisten dengan arah lanskap ancaman. Kantor Keamanan Informasi Federal Jerman menerbitkan peringatan publik pada pekan yang sama tentang alat AI agentik yang menurunkan biaya serangan siber, dengan menyebut ARTEX, CAIRN, dan PentAGI. Peringatan itu menyusul laporan dari Swiss dan Italia tentang serangan siber berskala besar yang digerakkan AI terhadap infrastruktur kritis.

Entah AI terlibat di SAP atau tidak, ekonomi dalam menemukan kredensial dan memahami kode yang tidak dikenal sudah berubah. Tugas yang dulu butuh manusia terampil berhari-hari — memetakan repositori, menemukan alur CI yang lemah, menulis umpan phishing yang meyakinkan — kini bisa sebagian diotomasi. Implikasi defensifnya bukan membeli pemindai AI. Implikasinya adalah menganggap proses manual yang tidak jelas tidak lagi sekuat dulu, dan menghapus kredensial permanen sebanyak mungkin.

## Yang belum kita ketahui

- **Repositori mana yang terdampak**, dan apakah ada yang berisi kode proprietary alih-alih alat dan contoh publik.
- **Bagaimana token dicuri** — phishing, malware infostealer, mesin pengembang yang dibobol, ekstensi berbahaya, atau kelemahan CI.
- **Berapa lama penyerang punya akses** sebelum SAP mendeteksi aktivitas itu.
- **Apakah kode yang diubah masuk ke build atau rilis mana pun**, dan apakah pelanggan menerimanya.
- **Apakah kunci penandatanganan terekspos** atau dirotasi sebagai pencegahan.
- **Siapa yang bertanggung jawab**, dan apakah insiden ini terkait dengan pencantuman operasi SAP Amerika Latin oleh kelompok ransomware Gentlemen pada akhir Oktober. SecurityWeek melaporkan keduanya tampaknya tidak berhubungan.

Pernyataan SAP bahwa tidak ada bukti akses tidak sah ke data bisnis pelanggan adalah pernyataan tentang data, bukan tentang integritas kode. Keduanya risiko berbeda dengan penawar berbeda, dan baru satu yang dibahas secara publik.

## Intinya

Ini insiden integritas kode sebelum menjadi insiden kebocoran data. Hal paling berguna yang bisa SAP terbitkan sekarang bukan jaminan lain bahwa pelanggan tidak terdampak, melainkan keterangan presisi tentang kode mana yang berubah, kunci mana yang dirotasi, dan apa yang harus diverifikasi pelanggan. Hal paling berguna yang bisa dilakukan pelanggan adalah membangun provenans: kanal resmi, versi yang di-pin, tanda tangan terverifikasi, dan daftar pendek sistem yang benar-benar bergantung pada keluaran pengembangan SAP.

Untuk landasannya, panduan kami tentang [threat modeling untuk tim kecil](/articles/threat-model-for-small-teams) dan [zero trust sebagai arsitektur](/articles/zero-trust-is-an-architecture) membahas bagian yang tidak bergantung pada pengungkapan vendor berikutnya.

## Pertanyaan yang sering diajukan

### Apa yang terjadi di SAP?

SAP mengonfirmasi insiden keamanan setelah laporan bahwa penyerang mengakses lingkungan GitHub-nya memakai token autentikasi karyawan yang dicuri, lalu memakainya untuk menyalin dan mengubah kode sumber. SAP menyatakan tidak menemukan bukti akses ke data bisnis pelanggan.

### Apakah data pelanggan dicuri?

SAP menyatakan penyelidikannya hingga saat ini tidak menemukan bukti akses tidak sah ke data bisnis pelanggan. Itu tidak menutup kemungkinan akses ke kode sumber, sistem internal, atau kredensial pengembang, dan penyelidikan masih berlangsung.

### Apakah peretas mengubah perangkat lunak SAP yang dipakai pelanggan?

Tidak ada bukti publik bahwa kode yang diubah dibangun ke dalam perangkat lunak yang dikirim ke pelanggan. SAP belum mengungkap repositori mana yang terdampak atau apakah kode yang dimodifikasi masuk ke rilis mana pun, jadi pertanyaan itu masih terbuka.

### Apa itu Project Granite?

"Project Granite" adalah nama kode internal yang dilaporkan dipakai SAP untuk penyelidikan insiden ini, menurut Der Spiegel. SAP belum mengonfirmasi nama itu atau membahas temuan penyelidikannya.

### Apakah pelanggan SAP perlu mengambil tindakan?

Pelanggan sebaiknya memastikan perangkat lunak berasal dari kanal resmi SAP, memeriksa tanda tangan, mem-pin pustaka dan perkakas build SAP, serta menghentikan pembaruan dependensi otomatis sampai SAP menerbitkan panduan yang lebih jelas. Organisasi yang mencerminkan repositori SAP perlu meninjau log audit GitHub dan izin token.

### Apakah kunci penandatanganan SAP dibobol?

Handelsblatt melaporkan bahwa SAP mengganti kunci penandatanganan sebagai bagian dari responsnya. SAP belum mengonfirmasi rotasi itu secara publik atau mengatakan apakah kuncinya terekspos. Mengganti kunci bisa berarti penanganan insiden atau tindakan pencegahan; perbedaannya penting bagi pelanggan yang memverifikasi artefak.
