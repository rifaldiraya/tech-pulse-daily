---
title: "Kyber Galaxy: Nvidia dan SpaceX Menaruh Superkomputer di Orbit, tapi Tagihannya Masih di Bumi"
slug: "nvidia-spacex-kyber-galaxy-orbital-rack"
description: "Rak Vera Rubin versi luar angkasa Nvidia lebih kecil, tanpa kabel, dan tahan radiasi, serta akan terbang bersama SpaceX pada 2027. Bagian tersulitnya adalah panas, jaminan utang, dan ekonomi inferensi di luar jaringan listrik."
category: "Perangkat Keras"
tags:
  - Nvidia
  - SpaceX
  - Kyber Galaxy
  - Pusat Data Orbit
  - Infrastruktur AI
  - Vera Rubin
author: "TechPulse Admin"
publishedAt: "2026-12-02"
updatedAt: "2026-12-02"
featured: true
popular: false
coverImage: "/images/articles/nvidia-spacex-kyber-galaxy-orbital-rack.png"
coverImageAlt: "Ilustrasi rak satelit biru dongker dengan panel surya dan jalur sirkuit oranye di atas kertas krem"
readingTime: 9
draft: false
schemaType: NewsArticle
---

# Kyber Galaxy: Nvidia dan SpaceX Menaruh Superkomputer di Orbit, tapi Tagihannya Masih di Bumi

Nvidia menghabiskan Selasa pagi melakukan apa yang biasa dilakukan perusahaan perangkat keras ketika pasar di Bumi makin padat: memindahkan acara peluncuran ke orbit.

Di GTC di Washington, D.C., perusahaan mengumumkan NVIDIA Space Computing, platform penuh yang berpusat pada **Kyber Galaxy**, versi rak Vera Rubin NVL72 yang lolos kualifikasi luar angkasa dan dirancang bersama SpaceX. Nvidia menyatakan sistem itu akan terbang tahun depan di atas satelit Starmind milik SpaceX yang sepenuhnya bertenaga surya, tempat ia mengolah data pengamatan Bumi dan menangani beban inferensi dari pelanggan di darat.

"Luar angkasa adalah perbatasan berikutnya untuk komputasi terakselerasi," kata Ian Buck, wakil presiden hyperscale dan komputasi berperforma tinggi Nvidia, dalam pengumuman tersebut. "Dirancang bersama SpaceX, Kyber Galaxy akan membawa komputasi terakselerasi Vera Rubin ke orbit."

Elon Musk membingkai proyek ini sebagai titik akhir logis dari peluncuran yang murah. "Tempat paling menarik secara ekonomi untuk menaruh komputasi adalah luar angkasa," katanya. "Membuka penggunaan penuh roket yang bisa dipakai ulang lewat Starship akan memungkinkan kami mengirim satelit Starmind SpaceX dengan superkomputer ke orbit pada skala yang dulu tak terbayangkan."

Kedua pernyataan itu adalah ambisi yang didandani sebagai peta jalan. Namun perangkat kerasnya cukup nyata untuk diperiksa.

## Apa yang sebenarnya diumumkan Nvidia

Kyber Galaxy mempertahankan topologi di darat: 72 GPU Rubin dan 36 CPU Vera yang disatukan NVLink menjadi satu sistem terakselerasi. Yang berubah adalah semua hal di sekitarnya.

| Komponen | Kyber Galaxy |
| --- | --- |
| Komputasi | 72 GPU NVIDIA Rubin, 36 CPU NVIDIA Vera, NVLink |
| Ukuran | Sepertiga volume Vera Rubin NVL72 versi darat |
| Sasis | Tanpa kabel, material dengan outgassing rendah |
| Keandalan | Toleran radiasi, pemulihan single-event upset |
| Daya | 100% surya, lewat satelit Starmind SpaceX |
| Pendinginan | Loop cairan ke radiator yang bisa dilepas |
| Perangkat lunak | CUDA, TensorRT-LLM, cuDNN, GeoNeMo, cuGeo, cuRF |
| Orbit | Orbit Bumi rendah |
| Peluncuran pertama | 2027, bersama SpaceX |

Detail tanpa kabel bukan sekadar kosmetik. Kabel menjadi beban saat peluncuran dan sumber masalah perawatan di wahana yang tertutup rapat. Nvidia menyatakan desain ulang itu memungkinkan kepadatan komputasi setara rak di darat dalam sepertiga ruang, yang membuatnya layak sebagai muatan komersial alih-alih eksperimen sains khusus.

Desain termal adalah klaim rekayasa yang paling menarik. Di orbit tidak ada udara untuk membuang panas secara konveksi dan tidak ada sungai untuk mendinginkan pembangkit. Loop cairan rak membuang panas sisa ke radiator yang bisa dilepas, lalu memancarkannya ke ruang hampa. Itu bekerja — setiap satelit melakukannya — tetapi skalanya berbeda ketika muatannya adalah rak akselerator, bukan pemancar telekomunikasi.

## Mengapa orbit, dan mengapa sekarang

Penawarannya bertumpu pada tiga argumen, dan hanya yang pertama yang tidak kontroversial.

Pertama, daya. Pusat data di darat makin terhambat oleh antrean interkoneksi jaringan listrik, lahan, air, dan penolakan warga. Sinar matahari di orbit Bumi rendah melimpah dan tidak memerlukan kontrak utilitas. Rilis Nvidia menyebut pusat data orbit berada "di luar kebutuhan daya dan pendinginan infrastruktur berbasis Bumi" — cara sopan mengatakan perusahaan sudah kehabisan tempat mudah untuk mencolokkan daya.

Kedua, kedekatan. Satelit mengumpulkan citra jauh lebih banyak daripada yang bisa dikirim ke darat atau dianalisis di onboard. Menempatkan inferensi di samping sensor mengurangi bandwidth yang dibutuhkan untuk mengubah piksel mentah menjadi jawaban, yang penting untuk respons bencana, pemantauan iklim, dan intelijen geospasial.

Ketiga, skala. SpaceX memiliki izin FCC untuk mengerahkan hingga satu juta satelit Starmind pada 2040, dan yang pertama diperkirakan meluncur tahun depan. Argumen Musk adalah bahwa penggunaan ulang penuh Starship menurunkan biaya mengirim massa ke orbit. Jika itu bertahan, komputasi menjadi kategori muatan berikutnya.

Argumen kedua dan ketiga masuk akal. Argumen pertama adalah yang sebenarnya dijual Nvidia: jalan memutar dari batas fisik dan politik pembangunan di Bumi.

## Baca huruf kecilnya

Pengumuman Nvidia dirumuskan dengan hati-hati. The Decoder mencatat bahwa perusahaan menyebut banyak fitur masih dalam pengembangan dan tidak memberikan komitmen pengiriman yang pasti. Itu normal untuk sebuah arsitektur referensi, dan sekaligus peringatan agar rilis pers tidak dibaca sebagai produk yang sudah dikirim.

Sudah ada ketidakkonsistenan kecil. Rilis Nvidia menyebut 36 CPU Vera; laporan CNBC menyebut 32. Selisih itu sepele, tetapi itulah jenis detail yang cenderung bergeser ketika sebuah produk dijelaskan lebih cepat daripada saat ia dibangun.

Penamaannya juga perlu dicermati. "Kyber" juga nama arsitektur rak generasi berikutnya Nvidia untuk darat, yang menurut laporan SemiAnalysis pada Juli mundur ke 2028 karena kesulitan membuat PCB midplane — laporan yang saat itu dibantah Nvidia. Kyber Galaxy adalah desain berbeda yang berbasis Vera Rubin NVL72, bukan rak NVL144 yang tertunda, tetapi nama yang sama mengingatkan bahwa peta jalan Nvidia pernah meleset.

Pengumuman ini juga mendarat di pekan yang canggung bagi kepemimpinan perusahaan. CEO sementara Colette Kress menghabiskan hari yang sama meyakinkan investor bahwa rencana pertumbuhan "sepenuhnya masih utuh" setelah pengunduran diri Jensen Huang, sementara Fortune melaporkan bahwa pengawasan SEC dapat meningkatkan perhatian pada tata kelola Nvidia. Debut di luar angkasa adalah pengalih perhatian yang berguna dari masalah di Bumi.

## Masalah jaminan utang

Hambatan teraneh bagi komputasi orbit bukanlah fisika. Melainkan kredit.

SpaceX menandatangani kesepakatan utang **$40 miliar** pada Oktober untuk membeli GPU, menurut CNBC dan The Decoder, dengan transaksi diperkirakan tutup pada paruh pertama 2027. Financial Times melaporkan pada November bahwa pemberi pinjaman Musk menginginkan jaminan agar chip AI yang dipakai sebagai agunan pinjaman tidak dikirim ke luar angkasa.

Alasan mereka jelas. Pemberi pinjaman bisa menyita rak di pusat data Memphis. Rak di orbit Bumi rendah berada di luar jangkauan tim penagih, sulit diasuransikan, dan mustahil diperiksa tanpa peluncuran. Aset orbit menyusut nilainya mengikuti jadwal kerusakan radiasi dan aturan deorbit, bukan nilai jual kembali.

Ketegangan itu merasuki seluruh proyek. Nvidia bukan pemasok netral di sini: ia berinvestasi di xAI, yang diakuisisi SpaceX pada 2026, sehingga pembuat chip itu menjadi pemegang saham besar SpaceX. SpaceX sendiri menjalankan pusat data yang ada di tempat seperti Memphis, membangun "secara eksklusif di atas Nvidia," mengembangkan model lewat anak perusahaan SpaceXSI, dan menjual kembali kapasitas komputasi kepada pelanggan termasuk Anthropic.

Pemasok yang sekaligus investor, pemasok, dan mitra peluncuran adalah risiko konsentrasi yang didandani sebagai integrasi vertikal. Jika komputasi orbit berhasil, pengaturan itu visioner. Jika meleset, struktur yang sama membuat penghapusan nilainya lebih sulit diurai.

## Tagihan fisika

Kasus rekayasanya layak diperiksa dengan ketelitian yang sama seperti pembiayaannya.

Sistem AI kelas rak adalah beban listrik ratusan kilowatt. Di luar angkasa, setiap watt panas sisa harus dipancarkan. Hukum Stefan-Boltzmann menetapkan batasnya: pada 300 K, permukaan hitam ideal memancarkan sekitar 459 W per meter persegi, dan pelat datar dua sisi kira-kira dua kali lipatnya. Radiator nyata, dengan faktor pandang, penyerapan sinar matahari, dan penurunan suhu di sepanjang loop, lebih buruk — sering di kisaran 300 hingga 500 W/m².

Hitung rak 150 kW pada 350 W/m², dan Anda butuh radiator sekitar 430 meter persegi. Itu lebih besar daripada susunan surya banyak satelit komersial. Radiator yang bisa dilepas Nvidia harus besar, kokoh, dan berorientasi presisi, dan setiap meter persegi menambah massa yang harus diangkat Starship.

Tenaga surya memiliki bentuk yang mirip. Konstanta matahari pada satu satuan astronomi sekitar 1.361 W/m². Susunan surya efisiensi 30%, mengarah dengan benar dan dikurangi karena kepadatan sel, suhu, dan degradasi, menghasilkan beberapa ratus watt per meter persegi. Beban 150 kW menyiratkan susunan surya dalam orde yang sama dengan radiator — ratusan meter persegi struktur.

Tidak satu pun dari ini membuat komputasi orbit mustahil. Itu menjadikannya masalah massa dan luas, yang justru merupakan jenis masalah yang diselesaikan oleh peluncuran murah. Tetapi itu juga menjelaskan mengapa pelanggan pertama akan sempit: pengamatan Bumi, pertahanan, pelacakan maritim, respons bencana — beban kerja yang nilainya lebih besar daripada bandwidth, dan di mana satelitnya sudah ada di atas sana.

Sisanya adalah rekayasa luar angkasa yang familiar: bit flip akibat radiasi, perawatan terbatas, siklus termal, puing, dan deorbit di akhir masa pakai. Pemulihan single-event upset Nvidia adalah mitigasi, bukan kekebalan. GPU adalah larik state yang besar, dan state di orbit rapuh.

## Apa yang bisa membuatnya berhasil

Tiga hal, dalam urutan kepentingan.

**Tempo peluncuran yang sama sekali berbeda dari hari ini.** Satu juta satelit pada 2040 berarti sekitar 70.000 per tahun, atau sekitar 190 per hari. Bahkan dengan asumsi izin itu aspiratif, tempo yang dibutuhkan bersifat industrial, bukan eksploratif. Starship harus menjadi rutin, murah, dan andal sebelum komputasi orbit menjadi rutin, murah, dan andal.

**Pelanggan yang tidak bisa menunggu jaringan listrik.** Inferensi di tepi jaringan sensor adalah kasus penggunaan terkuat. Lembaga pertahanan atau respons bencana yang butuh jawaban dalam hitungan menit, bukan jendela downlink, akan membayar premi yang tidak bisa disaingi region cloud.

**Pembiayaan yang memahami asetnya.** Pemberi pinjaman membutuhkan produk asuransi, jaminan kinerja, dan syarat salvage untuk perangkat keras yang tidak bisa diambil kembali. Nvidia dan SpaceX bisa mensubsidi generasi pertama, tetapi pasar membutuhkan generasi kedua.

## Yang perlu dipantau

- **Peluncuran pertama.** Tanggal 2027 tinggal setahun lagi. Perhatikan wahana yang dipakai, massa muatan, dan apakah radiatornya terbuka.
- **Anggaran daya.** Nvidia belum mempublikasikan daya rak atau luas radiator. Angka-angka itu, bukan jumlah GPU, yang menentukan apakah Kyber Galaxy adalah pusat data atau demonstrasi.
- **Syarat FCC.** Izin satu juta satelit akan disertai persyaratan puing, koordinasi, dan deorbit. Batasan itu membentuk desainnya sama kuatnya dengan fisika.
- **Ketentuan pinjaman.** Jika pemberi pinjaman mengeluarkan GPU dari kolam agunan, biaya pembiayaan komputasi orbit naik sebelum rak pertama terbang.
- **Peta jalan darat.** Jika Kyber kembali tertunda di Bumi, varian luar angkasa mewarisi penundaannya.

## Raknya nyata. Bisnisnya belum.

Kyber Galaxy adalah karya rekayasa yang kredibel. Menyusutkan sistem kelas NVL72 menjadi sepertiga volumenya, menghilangkan kabel, mengeraskannya terhadap radiasi, dan mendinginkannya di ruang hampa adalah kerja sulit, dan Nvidia serta SpaceX pantas mendapat pujian karena menunjukkan perangkat keras, bukan sekadar render.

Tetapi pengumuman itu juga taruhan bahwa tiga hal yang belum terbukti akan datang bersamaan: peluncuran berat yang murah, daya orbit melimpah, pendinginan skala rak, dan pemberi pinjaman yang bersedia membiayai aset yang tidak bisa mereka sita. Jika salah satunya meleset, ekonominya berubah.

Untuk sekarang, ringkasan jujurnya adalah Nvidia telah memindahkan masalah tersulit pusat data — panas, modal, dan depresiasi — dari darat ke langit tanpa menyelesaikannya. Raknya nyata. Tagihannya masih di Bumi.
