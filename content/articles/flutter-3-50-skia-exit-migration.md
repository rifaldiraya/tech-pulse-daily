---
title: "Flutter 3.50 Menutup Era Skia dan Mengirim Tagihan Migrasi ke Tim"
slug: "flutter-3-50-skia-exit-migration"
description: "Impeller kini satu-satunya renderer, Material 2 dihapus, multi-window desktop stabil, dan Wasm menjadi build web default. Flutter 3.50 adalah rilis tercepat dalam bertahun-tahun dari sisi runtime — sekaligus yang paling mahal untuk diadopsi."
category: "Teknologi Mobile"
tags:
  - Flutter
  - Dart
  - Impeller
  - Lintas Platform
  - Pengembangan Mobile
  - Migrasi Aplikasi
author: "TechPulse Admin"
publishedAt: "2026-11-17"
updatedAt: "2026-11-17"
featured: true
popular: false
coverImage: "/images/articles/flutter-3-50-skia-exit-migration.png"
coverImageAlt: "Diagram cetak biru pipeline frame Flutter dari thread UI melewati thread raster ke GPU, dengan jalur Skia dicoret dan Impeller disorot"
readingTime: 9
draft: false
schemaType: NewsArticle
---

# Flutter 3.50 Menutup Era Skia dan Mengirim Tagihan Migrasi ke Tim

Sebagian besar rilis Flutter bersifat menambah. Widget baru, build lebih cepat, panel DevTools yang menghemat satu sore. Flutter 3.50 tidak menambah. Ini rilis ketika framework akhirnya menghapus hal-hal yang ia minta maaf sejak 2022: Skia sebagai renderer cadangan, Material 2 sebagai sistem desain yang didukung, asumsi satu jendela di desktop, dan build web khusus JavaScript.

Hasilnya adalah framework yang jauh lebih koheren daripada sebelumnya, dan migrasi yang akan memakan biaya lebih besar bagi sebagian besar tim produksi dibandingkan empat rilis sebelumnya digabung. Itu bukan kebetulan. Utang rendering dan sistem desain tidak bisa dideprecate selamanya tanpa tagihannya akhirnya datang.

> Peningkatan runtime itu gratis. Biaya migrasi tidak, dan yang membayarnya adalah siapa pun yang memiliki diff visual.

Berikut apa yang sebenarnya berubah, apa yang rusak, dan urutan mengerjakannya.

## Rilis ini dalam satu tabel

| Area | Perubahan di 3.50 | Siapa yang merasakannya lebih dulu |
| --- | --- | --- |
| Rendering | Impeller satu-satunya renderer | Shader kustom, golden test |
| Sistem desain | Material 2 dihapus | Aplikasi yang terkunci pada tampilan M2 |
| Desktop | Multi-window stabil | Aplikasi desktop dan plugin |
| Web | WasmGC menjadi build default | Anggaran muat pertama yang ketat |
| Tooling | Swift Package Manager secara default | CI iOS dan macOS |

## Impeller bukan lagi sebuah flag

Impeller menjadi default di iOS pada 2023 dan di Android dua tahun kemudian, tetapi fallback Skia tetap ada di balik flag bagi siapa pun yang membutuhkannya. Di 3.50 fallback itu hilang. `--no-enable-impeller` dan `FLTEnableImpeller=false` masih diurai, tetapi build debug kini mencetak peringatan dan build release mengabaikannya sepenuhnya.

Itu menutup bab terakhir kisah shader-jank. Impeller mengompilasi shader-nya lebih awal, sehingga scroll pertama melewati daftar kompleks tidak lagi tersendat selama driver mengompilasi SkSL saat runtime. Bagi sebagian besar aplikasi, ini adalah peningkatan waktu frame terbesar sejak engine meninggalkan tata letak teks default platform.

Ia juga mempersempit apa yang boleh diasumsikan kode rendering Anda:

- **Shader fragmen kustom.** Shader `FragmentProgram` yang ditulis untuk SkSL ditranspilasi, bukan diemulasi. Batas loop dinamis, array uniform besar, dan mode blend eksotis gagal saat build alih-alih diam-diam merender salah — itu lebih baik, tetapi hanya jika Anda punya tes yang menjalankannya.
- **Blur dan mask.** `ImageFilter.blur` dan `BackdropFilter` memakai algoritma berbeda dengan sampling berbeda. Panel kaca yang tampak tertentu di Skia akan tampak sedikit lebih bersih dan memakan waktu GPU jauh lebih sedikit di Impeller.
- **Bayangan dan elevation.** Impeller menesselasi bayangan secara berbeda, sehingga setiap layar dengan elevation akan menghasilkan diff golden test. Perkirakan ratusan diff yang semuanya benar.
- **Rendering glyph.** Metrik teks stabil, tetapi hinting glyph dan perilaku subpiksel tidak identik. Tampilan yang mengandalkan ukuran font pecahan untuk mencapai spesifikasi desain bisa bergeser sepersekian piksel.

Konsekuensi praktisnya adalah pengujian regresi visual berhenti menjadi opsional. Jika tim Anda menganggap golden sebagai pelengkap, 3.50 adalah rilis yang mengubahnya menjadi jaring pengaman termurah yang Anda miliki.

```dart
// Menjalankan shader lewat jalur Impeller sesungguhnya di CI, bukan mengasumsikan ia bekerja.
testWidgets('shader kaca terkompilasi di Impeller', (tester) async {
  await tester.runAsync(() async {
    final program = await ui.FragmentProgram.fromAsset('shaders/glass.frag');
    expect(program.fragmentShader(), isNotNull);
  });
});
```

## Material 2 sudah hilang, dan ini migrasi tema bukan sekadar penamaan ulang

Material 3 telah menjadi default selama beberapa rilis, tetapi `useMaterial3: false` tetap menjadi jalan keluar bagi aplikasi yang belum menyelesaikan migrasi visualnya. Flag itu dihapus di 3.50, bersama default Material 2 yang ia pilih.

Bagi aplikasi yang tidak pernah menyetel flag tersebut, rilis ini mengubah sedikit. Bagi aplikasi yang mengunci diri ke Material 2 dengan menyetelnya ke `false`, tampilannya berubah pada hari peningkatan: tipografi beralih ke skala tipe 2021, komponen mengadopsi aturan elevation dan state layer baru, dan kerapatan beberapa kontrol bergeser.

Kesalahan mahal di sini adalah mencoba memulihkan kesamaan piksel. Material 2 dan Material 3 adalah bahasa desain berbeda, dan tema yang direkayasa untuk menghasilkan piksel lama akan berbenturan dengan setiap komponen yang Anda sentuh setelahnya. Cocokkan hierarki dan niat merek saja, lalu biarkan komponennya menjadi dirinya sendiri.

```dart
final scheme = ColorScheme.fromSeed(
  seedColor: const Color(0xFFE4572E),
  brightness: Brightness.light,
  dynamicSchemeVariant: DynamicSchemeVariant.fidelity,
);

final theme = ThemeData(
  colorScheme: scheme,
  extensions: const <ThemeExtension<dynamic>>[
    BrandTokens(radius: 18, gutter: 20, hairline: Color(0x1A0B1F33)),
  ],
);
```

Pindahkan keputusan merek ke dalam `ThemeExtension` dan hapus override `ElevatedButtonThemeData` per layar selagi Anda di sana. Setiap override yang Anda pertahankan adalah widget yang akan tampak salah lagi dalam beberapa rilis mendatang.

## Multi-window desktop stabil, dan plugin adalah penghambatnya

Kisah desktop Flutter selalu membawa catatan kaki: engine menginginkan satu jendela per proses, dan paket pihak ketiga mengakalinya. 3.50 menjadikan multi-window bagian kelas satu dari framework — satu engine, beberapa view, masing-masing dengan siklus hidup `WidgetsApp` sendiri.

Itu kemenangan nyata bagi perkakas, IDE, dan apa pun yang menginginkan panel inspektur terpisah. Ia juga menyingkap kelas bug plugin yang selama ini tak terlihat: plugin yang menyimpan satu `Activity`, memegang referensi `FlutterEngine` statis, atau mendaftarkan handler kanal tanpa pengenal view akan gagal pada jendela kedua. Plugin kamera, pemilih berkas, dan webview adalah tersangka biasanya.

Jalankan smoke test dua jendela sebelum Anda memercayai salah satunya. Satu jendela membuka webview sementara jendela lain memilih berkas sudah cukup untuk menemukan masalahnya di staging alih-alih di tiket dukungan.

## Web: Wasm menjadi default, dan ukurannya bertambah

`flutter build web` kini menghasilkan artefak WasmGC secara default. Flag lama `--wasm` dihapus, dan jalur JavaScript bertahan hanya sebagai jalur kompatibilitas bagi browser tanpa dukungan WasmGC, dipilih oleh loader yang mengirim kedua artefak.

Profil runtime-nya jelas membaik — waktu frame lebih stabil, startup lebih cepat setelah muatan pertama, tidak ada lagi kompilasi Dart ke JavaScript di thread utama. Profil muat pertamanya lebih buruk: Anda mengirim dua artefak, sehingga aplikasi berukuran sedang yang dulu mulai di 1,4 MB kini mendekati 2,3 MB sebelum kompresi. Deferred loading berhenti menjadi kemewahan dan menjadi bagian dari arsitektur.

Build debug juga kini mendapat hot reload di web secara default, yang diam-diam menghapus salah satu alasan terakhir untuk membiarkan simulator native tetap terbuka saat menulis kode UI.

## Peningkatan, secara berurutan

Urutan lebih penting daripada kecepatan di sini. Urutan ini memisahkan peningkatan framework dari migrasi visual, sehingga ketika ada yang rusak Anda tahu perubahan mana penyebabnya.

1. **Kunci SDK dan tingkatkan CI lebih dulu.** Naikkan versi di berkas toolchain Anda, jalankan `flutter pub get`, dan biarkan pipeline gagal sebelum manusia menyentuh aplikasinya. Analyzer yang gagal di CI lebih murah daripada build yang gagal di hari Jumat.
2. **Tingkatkan dependensi dalam satu commit, lalu terapkan perbaikan mekanis.** `flutter pub upgrade --major-versions`, diikuti `dart fix --apply`. Sebagian besar penghapusan Material 2 tercakup perbaikan otomatis, dan meninjau diff mekanis lebih cepat daripada mengetiknya.
3. **Regenerasi golden secara sengaja.** Tinjau diff per batch per layar, bukan satu per satu. Jika diff sebuah layar bersifat struktural dan bukan level rendering, itu bug tata letak, bukan perbedaan Impeller.
4. **Profil di perangkat terburuk yang Anda dukung.** Jejak memori Impeller di perangkat Android 2 GB lebih tinggi daripada Skia, dan raster cache berperilaku berbeda di bawah tekanan memori. Uji perangkat pada ponsel tertua di matriks dukungan Anda bukan hal opsional.
5. **Rilis bertahap dengan train sebelumnya tetap utuh.** Simpan build 3.4x selama seminggu. Rollback adalah keputusan bisnis; punya build untuk di-rollback adalah keputusan rekayasa.

| Apa yang rusak | Deteksi dengan | Perbaikan |
| --- | --- | --- |
| Shader SkSL kustom | Tes kompilasi shader | Tulis ulang di dalam subset Impeller |
| Tampilan Material 2 | Diff golden dan tangkapan layar | Adopsi M3, pindahkan merek ke extensions |
| Plugin satu jendela | Smoke test dua jendela | Perbarui, atau isolasi plugin-nya |
| Muat pertama web | Pemeriksaan ukuran bundel di CI | Deferred import, rute lazy |
| Build iOS/macOS | Build bersih di runner baru | Commit migrasi SPM |

## Yang masih belum diperbaiki 3.50

Menghapus Skia membuat engine lebih sederhana, tetapi tidak membuat ekosistemnya lebih cepat. Ekor panjang paket yang belum bermigrasi kini menjadi risiko utama dalam setiap peningkatan, dan framework tidak bisa memperbaikinya untuk Anda.

Sisa daftarnya akrab. Restorasi state masih menuntut lebih banyak kerja manual daripada seharusnya. Waktu build di monorepo besar tetap menjadi pajak terbesar bagi tim yang merilis beberapa aplikasi Flutter dari satu repositori. Aksesibilitas desktop masih tertinggal dari toolkit platform. Dan `flutter test` tidak bisa menangkap regresi rendering tanpa golden, yang justru celah yang dilebarkan 3.50.

Tidak satu pun dari itu alasan untuk menunda. Semua itu alasan untuk menganggarkan dua sprint alih-alih dua hari, dan memperlakukan diff visual sebagai deliverable alih-alih kebisingan.

## Putusannya

Flutter 3.50 adalah rilis yang dibutuhkan framework ini dua tahun lalu, dikirim dengan disiplin yang tidak biasa: penghapusannya tuntas, bukan sebagian, dan jalan keluarnya hilang, bukan dideprecate lagi. Aplikasi yang meningkat dengan hati-hati akan berakhir lebih cepat, lebih kecil secara arsitektural, dan lebih mudah dinalar.

Tetapi tagihannya nyata, dan denominasinya adalah golden test, audit plugin, dan satu pekan peninjauan visual yang tidak nyaman. Tim yang merencanakannya akan menganggap 3.50 sebagai rilis yang akhirnya melunasi utang framework. Tim yang tidak akan tetap menghabiskan dua sprint yang sama — hanya tanpa jadwal.
