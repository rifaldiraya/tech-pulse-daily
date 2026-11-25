---
title: "Ketika Kapasitas Hilang: Merancang Sistem yang Melemah, Bukan Runtuh"
slug: "cloud-capacity-failure-design"
description: "Gangguan Microsoft adalah masalah kapasitas, bukan masalah trafik. Perbedaan itu mengubah cara Anda merancang load shedding, backpressure, dan pemulihan."
category: "DevOps"
tags:
  - Keandalan
  - Perencanaan Kapasitas
  - Respons Insiden
  - Degradasi Anggun
  - SRE
author: "TechPulse Admin"
publishedAt: "2026-11-15"
featured: true
coverImage: "/images/articles/cloud-capacity-failure-design.png"
coverImageAlt: "Ilustrasi risograf rak server yang melepaskan beban, dicetak biru laut dan oranye di atas kertas krem"
readingTime: 9
draft: false
---

# Ketika Kapasitas Hilang: Merancang Sistem yang Melemah, Bukan Runtuh

Pada Kamis sore, Microsoft memberi tahu pelanggan bahwa cloud produktivitas mereka berada di bawah beban tinggi. Beberapa jam kemudian perusahaan mengoreksi diri: bebannya bukan lebih banyak orang, melainkan lebih sedikit server. "Beban tinggi ini bukan disebabkan peningkatan trafik, melainkan sejumlah server yang tiba-tiba tidak tersedia," kata pengumumannya, membebani infrastruktur yang tersisa.

Koreksi itu layak mendapat perhatian lebih daripada kronologi gangguannya. Lonjakan trafik dan hilangnya kapasitas tampak identik dari luar — latensi naik, error menyebar, antrean tumbuh — tetapi keduanya menuntut respons yang berlawanan. Trafik bisa Anda buang, karena kapasitasnya masih ada, menunggu. Kapasitas tidak bisa Anda buang jalan keluarnya, karena tempat Anda membuangnya juga hilang.

Sebagian besar sistem dirancang untuk kasus pertama dan diam-diam mengasumsikan yang kedua tidak pernah terjadi.

## Asumsi yang pertama patah

"Elastis" adalah kata yang dipakai industri untuk kapasitas cloud, dan itu akurat hanya dalam kondisi yang tidak pernah ditulis siapa pun:

- control plane yang meluncurkan pengganti dalam keadaan sehat
- kuota dan ruang alamat tersedia di zona target
- image mesin, registri paket, dan penyimpanan rahasia masih menjawab
- graf dependensi di belakang layanan tidak terdegradasi dengan cara yang sama

Ketika sebagian armada hilang sekaligus, kondisi-kondisi itu gagal bersamaan. Autoscaling mengirim permintaan ke sistem yang sudah kepayahan. Node pengganti boot, menarik image, mendaftar ke service discovery, dan memanaskan cache — itu pekerjaan, bukan kapasitas. Armada menyusut lebih cepat daripada kemampuannya pulih, dan setiap tindakan pemulihan bersaing dengan trafik yang coba dilayaninya.

Ada asimetri kedua. Lonjakan trafik terbatas: kampanyenya berakhir, game-nya rilis, iklan televisinya selesai, dan tekanannya turun. Hilangnya kapasitas tidak punya tanggal akhir sampai seseorang menemukan kerusakannya dan membalikkannya. Sistem yang disetel untuk lonjakan pendek biasanya disetel untuk menunggu sampai keadaan membaik. Naluri itu fatal di sini, karena menunggu justru yang menguras antrean.

## Empat cara kapasitas hilang menjadi gangguan

| Mode kegagalan | Tampilannya | Mengapa ia berlipat |
| --- | --- | --- |
| Kuota habis | Instance baru gagal dijadwalkan; error `InsufficientCapacity` | Jalur penggantian terblokir tepat saat dibutuhkan |
| Saturasi dependensi | Lapisan identitas, penyimpanan, atau DNS bersama melambat bagi semua pemanggil | Radius dampak melebihi komponen yang gagal |
| Amplifikasi retry | Tingkat error naik lebih cepat daripada kegagalan sebenarnya | Klien melipatgandakan beban dengan mencoba ulang serempak |
| Utang pemulihan | Antrean, cache, dan connection pool mengisi ulang bersamaan | Perbaikannya menghasilkan insiden berikutnya |

### Kuota dan kehabisan control plane

Setiap akun cloud punya plafon: kuota vCPU, alamat IP, IOPS disk, batas load balancer, batas laju API pada control plane itu sendiri. Semuanya tak terlihat sampai Anda membutuhkannya dalam skala. Autoscaling group yang harus mengganti 40% kapasitasnya dalam sepuluh menit akan menemukan setiap plafon itu pada saat bersamaan.

Perbaikannya membosankan dan harus dilakukan di muka: panaskan kapasitas lebih dulu, pertahankan buffer headroom seukuran kehilangan satu zona terburuk Anda, dan naikkan kuota sebelum insiden. Periksa tiap kuartal. Kenaikan kuota adalah perubahan lima menit pada Selasa yang tenang dan hal mustahil saat gangguan.

### Saturasi dependensi

Gangguan SaaS besar jarang berupa satu fitur yang rusak. Itu adalah dependensi bersama — identitas, direktori, penyimpanan, jaringan, pipeline deployment — yang berperilaku buruk bagi semua orang sekaligus. Microsoft 365 adalah puluhan layanan yang mengautentikasi ke lapisan yang sama, itulah sebab pelanggan mengalami kegagalan sebagian sebagai "semuanya mati."

Petakan dependensi bersama yang diwarisi layanan Anda sendiri. Jika perkakas insiden Anda, halaman status Anda, dan autentikasi Anda semuanya berada di belakang penyedia yang sama, mereka adalah satu dependensi, bukan tiga.

### Amplifikasi retry

Retry adalah cara paling umum masalah kapasitas kecil menjadi total. Klien dengan tiga retry tanpa jitter melipatgandakan permintaan yang gagal menjadi empat kali, serempak, tepat pada saat server punya ruang paling sedikit untuk menyerapnya.

Retry hanya aman ketika tiga hal berlaku: operasinya idempoten, anggaran retry-nya terbatas, dan jedanya diberi jitter. Jika salah satunya hilang, retry adalah pembangkit beban yang Anda kirim ke produksi.

### Pertumbuhan antrean dan utang pemulihan

Antrean menjaga pekerjaan selama kegagalan, itulah gunanya — dan itulah sebabnya ia menyembunyikan besarnya masalah. Exchange tetap menerima surat saat server mailbox tidak terjangkau, memperpanjang timeout pengirimannya menjadi 48 jam, dan pengguna akhirnya menerima pesan tertunda secara bergelombang. Antreannya bekerja. Ia juga mengubah insiden ketersediaan menjadi tumpukan selama berhari-hari.

Aritmetikanya tidak kenal ampun. Jika antrean tumbuh 1.000 pesan per detik dan terkuras 700, ia bukan "menyusul perlahan"; ia kehilangan 300 per detik, dan laju pengurasannya turun lebih jauh saat worker yang memprosesnya bersaing dengan klien yang menyambung ulang.

## Beri sistem perilaku di setiap tingkat kapasitas

Prinsip pengorganisasiannya sederhana: sistem Anda harus punya perilaku yang jelas dan disengaja pada 100% kapasitas, 60%, 30% — bukan hanya pada "cukup." Sebagian besar tim hanya merancang yang terakhir.

Mulailah dengan menamai tingkatannya secara eksplisit. Default yang berguna:

| Tingkat | Contoh | Perilaku saat kapasitas kurang |
| --- | --- | --- |
| Kritis keselamatan | Autentikasi, pembayaran, penulisan audit | Jangan pernah dibuang; cadangkan kapasitas |
| Pendapatan | Checkout, pencarian, pembacaan API inti | Turunkan kualitas, tetap layani |
| Interaktif | Rekomendasi, avatar, feed aktivitas | Sajikan versi basi atau hilangkan |
| Latar belakang | Analitik, pengindeksan, pembuatan thumbnail | Jeda sepenuhnya |

Tuliskan tabelnya, dapatkan persetujuan bisnis, lalu buat kodenya mematuhinya. Dokumen tingkat yang tidak diimplementasikan siapa pun hanyalah harapan.

### Load shedding per tingkat

Pembuangan beban harus terjadi di tepi dan per tingkat, bukan dari kolam bersama di mana pekerjaan analitik bisa membuat checkout kelaparan. Batas konkurensi per rute adalah kontrol termurah yang Anda miliki:

```nginx
# Ingress: lindungi checkout bahkan saat armada lebih kecil dari biasanya
limit_conn_zone $binary_remote_addr zone=per_client:10m;
limit_req_zone  $binary_remote_addr zone=per_client_rps:10m rate=20r/s;

server {
    location /api/checkout {
        limit_conn per_client 8;
        limit_req  zone=per_client_rps burst=40 nodelay;
        limit_req_status 429;

        proxy_read_timeout 15s;
        proxy_next_upstream error timeout http_502 http_503;
        proxy_next_upstream_tries 2;   # retry terbatas, jangan pernah badai
        proxy_pass http://checkout_upstream;
    }
}
```

Kembalikan `429` dengan `Retry-After` dan petunjuk jeda berjitter. Penolakan yang cepat dan jujur lebih baik daripada permintaan yang menempati worker selama tiga puluh detik sebelum timeout, dan ia memberi klien sesuatu untuk dipatuhi.

### Backpressure, bukan buffering tanpa batas

Setiap antrean butuh maksimum, dan setiap produsen harus merasakannya. Antrean tanpa batas bukan buffer; ia gangguan yang dijadwalkan belakangan, dengan bunga.

- Tetapkan batas kedalaman antrean yang diturunkan dari waktu pengurasan, bukan dari memori yang tersedia.
- Tolak di produsen ketika batas tercapai, dan biarkan pemanggil memutuskan.
- Beri peringatan berdasarkan estimasi waktu pengurasan, bukan kedalaman saja.

Jaga aritmetikanya tetap terlihat. Kedalaman dibagi laju pengurasan adalah satu-satunya angka yang menjawab "kapan ini sehat lagi":

```bash
depth=$(redis-cli LLEN jobs:default)
rate=$(redis-cli --raw GET metrics:jobs:drained_per_minute)
awk -v d="$depth" -v r="$rate" \
  'BEGIN { printf "%.0f menit untuk menguras\n", (r > 0 ? d / r : -1) }'
```

### Sekat

Isolasi kolam per dependensi dan per kelas tenant, sehingga satu dependensi tersaturasi tidak bisa menghabiskan setiap thread worker. Inilah perbedaan antara sebuah fitur yang melambat dan produk yang mati. Kolam worker untuk jalur pembayaran tidak boleh berbagi thread pool dengan pembuatan thumbnail, dan tenant berisik harus menabrak batas per tenant sebelum menabrak latensi semua orang.

### Mode terdegradasi

Sebagian fungsi paling berharga bersifat opsional, dan mengatakannya terang-terangan adalah keputusan desain:

- sajikan pembacaan dari cache saat penulisan tidak tersedia
- lewati pengayaan rekomendasi dan personalisasi
- buang telemetri dan analitik yang tidak esensial
- matikan facet pencarian, pertahankan hasil inti

Bangun ini sebagai flag yang bisa Anda balik dalam hitungan detik, dan uji secara berkala. Mode terdegradasi yang tidak pernah dijalankan dalam setahun hanyalah hipotesis, bukan kontrol.

## Pemulihan adalah peristiwa beban

Separuh masalah yang paling kurang direncanakan tim adalah jalan kembalinya. Menyalakan ulang server, memutar ulang antrean, menyambung ulang klien, dan mengisi ulang cache semuanya menghasilkan pekerjaan. Sistem yang gagal di bawah beban rutin gagal lagi dalam perjalanan naik.

Naikkan secara sengaja:

| Menit | Ingress | Tindakan |
| --- | --- | --- |
| 0–4 | 10% | Pastikan tingkat error dan saturasi datar pada beban rendah |
| 5–9 | 25% | Pantau latensi p99 dan laju pengurasan antrean |
| 10–19 | 50% | Panaskan cache; biarkan pekerjaan latar belakang dijeda |
| 20–29 | 75% | Aktifkan satu kelas latar belakang sekaligus |
| 30+ | 100% | Lanjutkan pekerjaan terjadwal, lalu tutup insidennya |

Dua aturan membuat kenaikan bertahap ini aman. Pertama, tahan setiap langkah cukup lama untuk mengamati tren, bukan satu sampel. Kedua, tetapkan kondisi pembatalan di muka — misalnya, "kembali ke 25% jika p99 melewati 800 ms selama dua menit" — sehingga keputusannya tidak dibuat oleh engineer on-call yang kelelahan pada pukul empat pagi.

Klien layak mendapat panduan yang sama. Terbitkan ekspektasi backoff, pertahankan jitter-nya, dan jangan biarkan urutan peluncuran aplikasi mobile membanjiri API begitu ia tersambung kembali.

## Ukur headroom, bukan uptime

Dasbor uptime adalah hal terakhir yang berubah dan paling tidak berguna selama insiden kapasitas. Saat ketersediaan turun, sinyal bergunanya sudah berumur beberapa menit. Lacak angka yang menggambarkan seberapa dekat Anda dengan tepi:

| Sinyal | Pertanyaan yang dijawab | Tanda peringatan |
| --- | --- | --- |
| Saturasi dependensi terpanas | Lapisan mana yang paling dekat batasnya? | Bertahan di atas 70% |
| Headroom kapasitas | Bisakah kita kehilangan satu zona dan tetap melayani? | Di bawah setara satu zona |
| Waktu penggantian node | Seberapa cepat armada pulih? | Lebih lama dari anggaran error Anda |
| Estimasi pengurasan antrean | Kita menyusul atau tertinggal? | Tren naik selama 10 menit |
| Pemakaian kuota | Apa yang menghambat scale-out? | Di atas 80% dari plafon mana pun |
| Rasio retry | Apakah klien memperbesar kegagalan? | Di atas 1,2× volume permintaan |

Satu metrik lain layak dibangun meski tampak seperti dokumentasi: peta radius dampak. Untuk setiap dependensi kritis, tuliskan apa yang berhenti bekerja ketika ia gagal, dan siapa pemilik fallback-nya. Anda akan menemukan tumpang tindih yang tidak Anda ketahui — dan itulah intinya.

## Latih kehilangan kapasitas

Eksperimen chaos yang mematikan satu pod mengajari Anda bahwa Kubernetes menyalakan ulang pod. Itu tidak mengajari Anda apa yang terjadi ketika sepertiga armada tidak tersedia selama enam jam. Hilangkan kapasitas, bukan instance:

- keluarkan satu zona penuh dari layanan pada jam kerja
- batasi dependensi ke 30% dari throughput normal
- blokir registri image selama sepuluh menit dan amati jalur rollout
- picu badai retry dengan sengaja, dengan klien yang Anda kendalikan

Jalankan ini dengan kondisi berhenti dan hipotesis. "Tingkat checkout harus tetap di bawah p99 500 ms sementara rekomendasi menghilang" adalah klaim yang bisa diuji. "Mari lihat apa yang terjadi" bukan.

## Yang bisa diambil dari pekan ini

Gangguan Microsoft masih dijelaskan, dan akar masalahnya mungkin ternyata sesuatu yang tidak dimodelkan siapa pun. Pelajarannya tetap berlaku: kehilangan server lebih sulit dikelola daripada mendapat pengguna, karena tuas biasanya mengasumsikan ada tempat sehat untuk tumbuh.

Perlakukan kapasitas sebagai properti arsitektur alih-alih baris di faktur. Putuskan apa yang sistem Anda lakukan ketika ia hanya punya separuh mesin dari yang diharapkan. Tuliskan tingkatannya, batasi antreannya, batasi retry-nya, dan latih kenaikan bertahapnya. Cloud bukan pasokan mesin tanpa batas; ia adalah pasokan mesin yang belum Anda perhitungkan. Tim yang tetap online adalah yang merencanakan hari ketika pasokannya berhenti.
