---
title: "Bug Jembatan: Mengapa Keamanan Lintas Rantai Terus Gagal dengan Cara yang Sama"
slug: "cross-chain-bridge-failure-modes"
description: "Jembatan kehilangan dana karena lima pola yang sama — pesan tak terverifikasi, penandatangan tumpang tindih, replay, otoritas mint, dan penarikan tanpa batas. Perbaikannya bersifat arsitektural, bukan audit lagi."
category: "Blockchain"
tags:
  - Lintas Rantai
  - Jembatan
  - Keamanan
  - Konsensus
  - Manajemen Kunci
author: "TechPulse Admin"
publishedAt: "2026-11-16"
featured: true
coverImage: "/images/articles/cross-chain-bridge-failure-modes.png"
coverImageAlt: "Diagram cetak biru dua blockchain yang dihubungkan lapisan relay, dengan pesan palsu melewati verifier"
readingTime: 9
draft: false
---

# Bug Jembatan: Mengapa Keamanan Lintas Rantai Terus Gagal dengan Cara yang Sama

Jembatan adalah janji: aset yang dikunci di satu rantai akan dihormati di rantai lain. Berbeda dari kontrak yang hanya mengubah state-nya sendiri, jembatan meminta rantai asing untuk memercayai sebuah pesan. Kepercayaan itu ditegakkan oleh dua hal — aturan verifikasi dan sekumpulan kunci — dan hampir setiap kerugian besar mematahkan salah satunya.

Insidennya akrab: Wormhole, Ronin, Nomad, Harmony, BNB Chain. Yang kurang diperhatikan adalah betapa mirip kesalahan mendasarnya. Tidak satu pun membutuhkan pematahan kriptografi baru. Masing-masing mengubah mode kegagalan yang sudah diketahui menjadi kerugian sembilan digit karena jembatan itu tidak punya lapis pertahanan kedua setelah yang pertama gagal.

## Jembatan adalah adaptor konsensus

Rantai sumber menghasilkan finalitas. Rantai tujuan perlu memutuskan apakah sebuah peristiwa di sumber benar-benar terjadi. Sisanya hanya perpipaan.

Hanya ada beberapa cara menjawab pertanyaan itu:

- **Light client.** Tujuan memverifikasi header dan bukti rantai sumber sendiri.
- **Optimistis.** Pesan dianggap valid kecuali ada yang membuktikan sebaliknya dalam jendela tantangan.
- **Bukti validitas.** Prover memasok bukti zero-knowledge bahwa transisi state benar.
- **Himpunan validator eksternal.** Sekelompok penandatangan menyatakan peristiwanya: multisig, MPC, atau komite berbasis staking.

Masing-masing adalah sistem konsensus kedua yang dipasang pada yang pertama, dan masing-masing gagal dengan cara berbeda. Light client gagal pada pemilihan fork, weak subjectivity, dan bug implementasi. Sistem optimistis gagal ketika pengawas tidur atau jedanya lebih pendek dari kenyataan. Bukti validitas gagal di sirkuit, trusted setup, dan ketersediaan prover. Himpunan validator eksternal gagal ketika kunci dikompromikan, penandatangan tidak independen, atau pemeriksaan ambang itu sendiri salah.

Kustodi adalah separuh lainnya. Aset terkunci di rantai sumber adalah honeypot, dan aset yang dicetak di tujuan adalah mesin cetak. Keamanan sebuah jembatan adalah yang lebih lemah antara verifikasi dan kustodinya — itulah sebab verifier yang diaudit sempurna masih bisa menaungi kerugian total.

| Mode kegagalan | Apa yang sebenarnya rusak | Contoh historis | Kontrol yang membatasinya |
| --- | --- | --- | --- |
| Bukti tak terverifikasi atau dipalsukan | Pemeriksaan yang menentukan validitas pesan | Wormhole, 2022 | Verifier imutabel, tanpa jalur sukses usang |
| Tumpang tindih penandatangan dan operator | Asumsi independensi di balik ambang | Ronin dan Harmony, 2022 | Operator berbeda, kunci perangkat keras, rotasi |
| State tak terinisialisasi atau fail-open | Nilai default diperlakukan sebagai terpercaya | Nomad, 2022 | Inisialisasi fail-closed, upgrade tersegel |
| Otoritas mint tanpa batas | Kemampuan tujuan menciptakan nilai | BNB Bridge, 2022 | Invarian pasokan dan batas mint per epoch |
| Tanpa batas keluar | Kecepatan nilai bisa keluar | Sebagian besar pengurasan besar | Batas belanja, jeda, circuit breaker |

## Pesan yang membuktikan dirinya sendiri

Wormhole kehilangan sekitar 326 juta dolar pada Februari 2022. Tanda tangan guardian jembatan seharusnya menjadi gerbang setiap transfer. Penyerang tidak memalsukan kunci guardian. Mereka mencapai jalur verifikasi tanda tangan yang sudah dideprecate yang menerima input yang dirancang khusus, lalu memakainya untuk mencetak wrapped ETH di Solana tanpa mengunci apa pun di Ethereum.

Detail pentingnya adalah di mana bug itu berada. Bukan di logika transfer, akuntansi, atau kontrak token. Ia berada di fungsi yang mengembalikan boolean yang dipercaya semua fungsi lain. Satu jalur yang mengatakan "valid" padahal seharusnya "tidak valid" sudah cukup untuk melewati desain yang sebaliknya benar.

Inilah sebab verifier layak mendapat pemeriksaan lebih ketat daripada logika bisnis di sekitarnya:

- setiap cabang yang bisa mengembalikan `true` adalah bagian dari permukaan serangan
- kode kompatibilitas yang ada untuk mendukung pesan lama adalah liabilitas permanen
- verifier harus kecil, imutabel, dan bebas dari jalan pintas berhak istimewa
- tes harus memberinya input cacat, terpotong, diulang, dan berurutan secara adversarial

Jika verifier bisa di-upgrade, auditnya hanya valid sampai upgrade berikutnya. Jika ia imutabel, bug-nya permanen — itu argumen untuk menjaganya cukup kecil agar bisa dinalar secara formal, bukan untuk membiarkannya bisa di-upgrade dan tidak diaudit.

## Kunci yang juga merupakan operator

Ronin membutuhkan lima dari sembilan tanda tangan validator. Penyerang mendapat lima: empat dioperasikan Sky Mavis dan satu dari allowlist DAO. Ambangnya benar di atas kertas. Independensi yang diasumsikannya tidak ada. Jembatan Horizon milik Harmony memiliki multisig dua-dari-lima, dan dua kunci sudah cukup.

Kriptografi ambang adalah pernyataan tentang menghitung pihak berbeda, bukan kunci berbeda. Jembatan lima-dari-sembilan di mana empat kunci berada di akun cloud yang sama, pipeline CI yang sama, atau tim tiga orang yang sama lebih dekat ke jembatan dua-dari-sembilan daripada yang disiratkan dasbor.

Layak ditanyakan pada himpunan validator mana pun:

- siapa yang secara fisik mengendalikan setiap kunci, dan di yurisdiksi mana
- apakah kunci dihasilkan dan disimpan di modul perangkat keras
- apakah penandatanganan memerlukan langkah persetujuan manusia untuk pesan besar
- apakah organisasi yang sama menjalankan relayer, penandatangan, dan pemantauan
- kapan kunci terakhir dirotasi, dan apakah rotasinya pernah dilatih

Seremoni kunci adalah keamanan operasional, dan keamanan operasional tidak muncul di diff Solidity. Justru itulah tempat jembatan patah.

## Inisialisasi yang tidak pernah berjalan

Nomad kehilangan sekitar 190 juta dolar pada Agustus 2022 setelah bug inisialisasi membuat root terpercaya disetel ke nol. Karena nol diperlakukan sebagai root valid, pesan apa pun bisa dibuktikan terhadapnya. Begitu penyerang pertama mendemonstrasikan eksploitnya, peniru mengulanginya dengan calldata yang disalin sampai jembatan itu kosong.

Dua pelajaran layak dipisahkan. Pertama, state tak terinisialisasi harus gagal tertutup. Proxy yang belum diinisialisasi seharusnya menolak setiap pesan, bukan menerima nilai default sebagai kebenaran. Kedua, kemampuan upgrade menjaga otoritas tetap hidup jauh setelah audit. Implementasi bisa benar dan tetap diganti dengan yang tidak benar.

Kontrol praktis:

- konstruktor atau inisialisasi yang revert pada alamat nol dan root nol
- flag `initialized` eksplisit yang diperiksa di setiap titik masuk, bukan hanya di setter
- tes yang men-deploy kontrak dalam kondisi mentah dan memastikan setiap jalur pesan revert
- upgrade dengan timelock, diff yang diterbitkan, dan rencana rollback
- pause darurat yang menghentikan mint tetapi tidak pernah menghentikan penarikan

## Otoritas mint

Pada Oktober 2022 jembatan BNB Chain menerima bukti palsu atas setoran yang tidak pernah terjadi dan mencetak dua juta BNB, bernilai sekitar 570 juta dolar. Fungsi mint dibatasi dengan benar hanya untuk jembatan. Masalahnya adalah satu-satunya hal yang berdiri antara penyerang dan pasokan baru adalah verifier bukti, dan verifier itu bisa diyakinkan.

Mint bukan transisi state biasa. Ia adalah momen nilai diciptakan, dan harus diperlakukan sebagai otoritas terpisah dari pengiriman pesan:

```solidity
function mint(bytes32 assetId, address to, uint256 amount, bytes calldata proof) external {
    if (!verifier.verify(assetId, to, amount, proof)) revert InvalidProof();
    if (minted[assetId] + amount > locked[assetId]) revert Insolvent(assetId);
    if (amount > epochCap[assetId] - epochMinted[assetId]) revert CapExceeded();
    minted[assetId] += amount;
    epochMinted[assetId] += amount;
    _mint(to, amount);
}
```

Pemeriksaan solvabilitas adalah yang paling penting: untuk setiap aset dan setiap rute, pasokan yang dicetak tidak boleh melebihi kustodi yang terkunci. Itu invarian sederhana, murah dihitung, dan mengubah eksploit tak terbatas menjadi terbatas. Bug bukti masih bisa mencetak, tetapi hanya sampai sebanyak yang benar-benar terkunci.

## Tanpa batas belanja, tanpa waktu merespons

Sebagian besar post-mortem menggambarkan jembatan yang terkuras dalam beberapa transaksi saja. Bahkan jembatan dengan verifier benar punya masalah waktu respons: pemantauan mendeteksi, manusia mengakui, multisig bersidang. Urutan itu butuh menit hingga jam. Jembatan tanpa batas memberi penyerang seluruh waktu yang mereka butuhkan.

Kerugian yang terbatas adalah tujuan desain, bukan pengakuan kegagalan. Kontrolnya tidak menarik dan efektif:

- batas belanja per jam dan per hari per rute, seukuran lalu lintas normal ditambah margin
- circuit breaker global yang trip ketika invarian solvabilitas menyimpang
- jeda untuk penarikan di atas ambang, dengan proses override eksplisit
- jalur keluar yang tetap terbuka ketika mint dijeda
- batas yang diterbitkan, sehingga integrator bisa merencanakan di sekitarnya

Pembatasan laju bukan pengganti verifikasi. Ia adalah perbedaan antara kehilangan volume sehari dan kehilangan seluruh kas.

## Yang terlewat oleh audit

Audit itu perlu dan secara struktural tidak lengkap. Tinjauan memeriksa kode pada satu commit, di bawah asumsi yang dinyatakan, dengan waktu terbatas. Jembatan gagal di titik ketika asumsi bertemu operasi:

- verifier-nya benar, tetapi jalur sukses lama masih ada
- ambangnya benar, tetapi penandatangan tidak independen
- kontraknya benar, tetapi deployment diinisialisasi skrip yang tidak dijalankan ulang siapa pun
- kodenya benar, tetapi sebuah upgrade menggantinya
- logikanya benar, tetapi tesnya hanya mencakup jalur bahagia

Fuzzing pesan adversarial menutup sebagian celah. Tes berbasis properti menutup lebih banyak: nyatakan invariannya, lalu biarkan fuzzer mencoba mematahkannya. "Yang dicetak tidak pernah melebihi yang terkunci" dan "sebuah pesan diproses paling banyak sekali" adalah klaim yang bisa diuji. "Kami meninjau kodenya dengan cermat" bukan.

## Daftar periksa sebelum memercayai jembatan

Bagi pengguna dan integrator, risiko jembatan tidak seragam. Ia bisa diinterogasi.

| Pertanyaan | Jawaban wajar | Tanda bahaya |
| --- | --- | --- |
| Apa yang membuktikan sebuah pesan? | Light client, bukti validitas, atau himpunan validator bernama dengan spesifikasi publik | "Validator terpercaya", tanpa penjelasan |
| Siapa yang bisa meng-upgrade verifier? | Timelock plus multisig terdistribusi | Kunci tunggal, tanpa jeda |
| Seberapa independen penandatangannya? | Organisasi dan infrastruktur berbeda | Operator sama, akun cloud sama |
| Apa yang terjadi pada penarikan besar? | Jeda dan batas, dengan tinjauan | Instan dan tanpa batas |
| Bisakah Anda keluar tanpa jembatan? | Aset kanonik atau penarikan native | Hanya IOU terbungkus |
| Apakah ada rencana insiden yang diterbitkan? | Pause, batas, pengungkapan, rollback yang dilatih | "Kami akan menanganinya" |

Tidak satu pun pertanyaan ini menuntut membaca bytecode. Semuanya operasional, dan berkorelasi lebih baik dengan kelangsungan hidup daripada besarnya anggaran audit.

## Yang bisa diambil dari ini

Bug jembatan bukan satu bug tunggal. Ia adalah asumsi bahwa sebuah pesan bisa dipercaya karena ia tiba. Setiap generasi jembatan membangun kembali sambungan yang sama antara dua sistem konsensus — dan setiap generasi menemukan ulang bahwa sambungan itu butuh batas sendiri, kebersihan kunci sendiri, dan rencana kegagalan sendiri.

Tim yang jembatannya tetap solvent bukan yang punya audit terbanyak. Mereka adalah yang mengasumsikan verifier-nya akan pada akhirnya salah, membatasi apa yang bisa dilakukan verifier yang salah, dan melatih pause sebelum mereka membutuhkannya.
