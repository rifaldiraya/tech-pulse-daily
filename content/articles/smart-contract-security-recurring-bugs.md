---
title: "Keamanan Smart Contract: Bug yang Terus Berulang"
slug: "smart-contract-security-recurring-bugs"
description: "Reentrancy, kontrol akses rusak, asumsi oracle, dan jebakan upgrade — pola kegagalan berulang di balik kerugian smart contract, dan cara merancang untuk mencegahnya."
category: "Blockchain"
tags:
  - Smart Contract
  - Solidity
  - Keamanan
  - Audit
author: "TechPulse Admin"
publishedAt: "2026-10-12"
updatedAt: "2026-10-13"
coverImage: "/images/articles/smart-contract-security-recurring-bugs.png"
coverImageAlt: "Kode smart contract dengan anotasi tinjauan keamanan"
readingTime: 8
draft: false
---

# Keamanan Smart Contract: Bug yang Terus Berulang

Insiden smart contract sering digambarkan sebagai eksploit baru. Dalam praktiknya, sebagian besar kerugian bermuara pada sekumpulan kecil pola yang telah didokumentasikan bertahun-tahun: reentrancy, kontrol akses yang hilang, panggilan eksternal tidak aman, manipulasi oracle, dan kesalahan upgrade.

Teknologinya baru; mode kegagalannya tidak.

## Reentrancy masih bersama kita

Reentrancy terjadi ketika sebuah kontrak memanggil alamat eksternal sebelum menyelesaikan pembaruan state-nya sendiri. Kontrak eksternal memanggil balik dan mengamati state yang tidak konsisten.

Perbaikan klasiknya adalah checks-effects-interactions: perbarui state Anda sendiri sebelum melakukan panggilan eksternal.

```solidity
function withdraw(uint256 amount) external {
    uint256 balance = balances[msg.sender];
    require(balance >= amount, "saldo tidak cukup");

    // Efek lebih dulu
    balances[msg.sender] = balance - amount;

    // Interaksi terakhir
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok, "transfer gagal");
}
```

Guard reentrancy membantu, tetapi bukan pengganti urutan yang benar. Reentrancy lintas fungsi dan read-only bisa melewati guard naif, terutama ketika kontrak mengekspos fungsi view yang diandalkan protokol lain.

## Kontrol akses adalah masalah desain

Banyak insiden berasal dari fungsi berhak istimewa tanpa modifier, peran yang terlalu luas, atau initializer yang bisa dipanggil siapa pun.

Daftar periksa:

- Setiap fungsi yang mengubah state punya model otorisasi eksplisit.
- Peran mengikuti hak istimewa paling sedikit dan didokumentasikan.
- Initializer dilindungi dan hanya bisa berjalan sekali.
- Transfer kepemilikan dilakukan dua langkah.
- Kekuasaan darurat dibatasi timelock atau dikendalikan multisig.

```solidity
modifier onlyRole(bytes32 role) {
    require(hasRole(role, msg.sender), "tidak berwenang");
    _;
}

function setFee(uint256 newFee) external onlyRole(FEE_ADMIN) {
    require(newFee <= MAX_FEE, "biaya terlalu tinggi");
    fee = newFee;
}
```

Modifier tidak cukup jika perannya bisa diberikan oleh kunci yang dikompromikan. Manajemen kunci adalah bagian dari model keamanannya.

## Asumsi oracle adalah asumsi protokol

Jika sebuah kontrak memercayai price feed, ia mewarisi mode kegagalan feed itu: data basi, manipulasi, ketidakcocokan desimal, dan celah pasar.

Tanyakan:

1. Bagaimana harganya bersumber dan diagregasi?
2. Seberapa segar, dan apa yang terjadi ketika basi?
3. Bisakah satu venue memanipulasinya dalam satu transaksi?
4. Apakah desimalnya dinormalkan dengan benar?
5. Apakah ada circuit breaker untuk pergerakan ekstrem?

Protokol pinjaman yang melikuidasi pada harga termanipulasi bukan sedang mengalami bug oracle. Ia sedang mengalami asumsi desain yang tidak pernah divalidasi.

> "Terpercaya" bukan properti keamanan. Ia deskripsi tentang apa yang Anda pilih untuk diandalkan.

## Aritmetika dan presisi

Aritmetika terperiksa Solidity 0.8+ menghapus overflow diam-diam, tetapi kehilangan presisi tetap ada. Pembagian sebelum perkalian, pembulatan ke arah yang salah, dan desimal yang tidak cocok menciptakan kebocoran lambat dan kesalahan akuntansi yang bisa dieksploitasi.

Gunakan aturan pembulatan eksplisit dan uji dengan nilai ekstrem. Untuk kode keuangan, tes berbasis properti dan pemeriksaan invarian menangkap lebih banyak daripada tes berbasis contoh.

## Upgrade adalah pintu belakang secara desain

Upgrade proxy memungkinkan perbaikan, tetapi juga memungkinkan perubahan katastrofik. Lindungi sesuai proporsinya.

- Simpan alamat implementasi di balik timelock.
- Wajibkan persetujuan multisig untuk upgrade.
- Verifikasi kompatibilitas tata letak penyimpanan.
- Uji jalur upgrade di fork dengan state nyata.
- Terbitkan niat upgrade sebelum eksekusi.

Kunci upgrade yang bisa mengubah saldo setara dengan bank sentral tanpa pengawasan. Pengguna harus tahu itu sebelum menyetor dana.

## Pengujian melampaui unit test

Keamanan smart contract butuh beberapa lapisan:

| Lapisan | Menangkap |
| --- | --- |
| Unit test | Logika dasar dan kontrol akses |
| Fuzz test | Input tak terduga dan batas |
| Invariant test | Akuntansi rusak lintas urutan |
| Fork test | Integrasi dengan protokol nyata |
| Verifikasi formal | Properti spesifik, mahal tetapi presisi |
| Audit eksternal | Asumsi yang berhenti dilihat tim |

Tidak ada satu lapisan yang cukup. Tujuannya adalah cara-cara independen untuk salah.

## Daftar periksa pra-deployment

1. Enumerasi setiap panggilan eksternal dan asumsi kepercayaannya.
2. Verifikasi pembaruan state mendahului interaksi.
3. Pastikan setiap fungsi berhak istimewa punya peran dan jeda.
4. Uji kegagalan oracle dan perilaku harga basi.
5. Jalankan invariant test atas urutan panjang.
6. Simulasikan upgrade terhadap state nyata.
7. Siapkan pause atau circuit breaker yang terpantau.
8. Terbitkan audit dan risiko residualnya.

## Keamanan adalah properti pemeliharaan

Deployment adalah awal permukaan serangan, bukan akhir. Pantau peristiwa, lacak tindakan admin, dan latih respons insiden. Bug berulang tetap ada karena tim memperlakukan keamanan sebagai kotak centang pra-rilis. Tim yang menghindarinya memperlakukannya sebagai praktik rekayasa berkelanjutan.
