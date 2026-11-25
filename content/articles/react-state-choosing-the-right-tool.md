---
title: "State di React 2026: Memilih Alat yang Tepat"
slug: "react-state-choosing-the-right-tool"
description: "State lokal, state URL, state server, dan state klien bersama adalah masalah berbeda. Kerangka keputusan untuk menjaga aplikasi React tetap bisa diprediksi."
category: "Ekosistem React"
tags:
  - React
  - Manajemen State
  - Arsitektur
  - TypeScript
author: "TechPulse Admin"
publishedAt: "2026-11-04"
updatedAt: "2026-11-05"
coverImage: "/images/articles/react-state-choosing-the-right-tool.png"
coverImageAlt: "Diagram berlapis yang mewakili berbagai jenis state aplikasi"
readingTime: 7
draft: false
---

# State di React 2026: Memilih Alat yang Tepat

Aplikasi React jarang menderita karena kurang pilihan manajemen state. Mereka menderita karena menempatkan state yang salah di tempat yang salah. Filter yang seharusnya ada di URL berakhir di context; respons server disalin ke store global; flag buka-tutup modal menjadi API publik.

Perbaikannya bukan library lain. Ia adalah latihan klasifikasi singkat sebelum menulis kode state apa pun.

## Empat jenis state

Sebagian besar state aplikasi jatuh ke salah satu dari empat keranjang:

1. **State UI lokal** — dropdown terbuka, tab dipilih.
2. **State URL** — kata pencarian, filter, paginasi, urutan.
3. **State server** — data milik API, dengan siklus hidupnya sendiri.
4. **State klien bersama** — draf, pilihan, dan alur kerja yang melintasi komponen.

Masing-masing punya rumah alaminya. Mencampurnya menciptakan bug sinkronisasi yang tidak bisa diperbaiki memoisation sebanyak apa pun.

## State lokal sebaiknya tetap lokal

Jika hanya satu komponen dan anak-anaknya yang butuh sebuah nilai, gunakan `useState` atau `useReducer`. Jangan angkat ke atas "untuk berjaga-jaga". Mengangkat state nanti itu murah; men-debug state global yang tidak perlu tidak.

```tsx
function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {title}
      </button>
      {open ? <div>{children}</div> : null}
    </div>
  );
}
```

`useReducer` lebih cocok ketika transisinya punya nama dan aturan. Reducer membuat state tidak valid lebih sulit direpresentasikan dan memberi Anda fungsi murni yang bisa diuji.

## State URL kurang dihargai

Filter, kueri pencarian, dan paginasi biasanya harus hidup di URL. Manfaatnya langsung terasa:

- Tautannya bisa dibagikan.
- Tombol kembali dan maju berperilaku benar.
- Komponen server bisa membaca state yang sama.
- Analitik bisa mengukur niat pengguna yang sebenarnya.

Di App Router, baca `searchParams` di server dan perbarui URL dengan router di klien. Hindari menyalin state URL ke state React lalu menyinkronkannya balik; pilih satu sumber kebenaran.

> Jika pengguna mengharapkan refresh mempertahankannya, ia mungkin memang milik URL.

## State server bukan state global

Data yang diambil dari API punya persoalan yang diabaikan store biasa: caching, revalidasi, penyegaran latar belakang, deduplikasi permintaan, dan retry error. Perlakukan sebagai kategori terpisah.

Dengan komponen server, banyak dari ini menghilang. Ambil data di server, render HTML, dan gunakan pengambilan sisi klien hanya untuk data yang benar-benar interaktif. Ketika Anda memang butuh cache klien, pilih alat yang dirancang untuk state server alih-alih membuatnya sendiri di dalam context.

## State klien bersama punya ambang tinggi

State global dibenarkan ketika komponen yang berjauhan menyunting model yang sama: editor bertahap, keranjang belanja, kanvas dengan toolbar. Bahkan saat itu, pilih primitif terkecil yang bekerja.

| Kebutuhan | Pilihan default |
| --- | --- |
| Toggle di dalam satu komponen | `useState` |
| Transisi yang saling terkait | `useReducer` |
| Konfigurasi statis yang dioper dalam | Context |
| Filter dan paginasi | Search params URL |
| Cache data jarak jauh | Komponen server atau library query |
| Alur kerja lintas halaman | Store eksternal kecil |

Context adalah mekanisme injeksi dependensi, bukan optimasi performa. Setiap konsumen re-render ketika nilai context berubah, jadi pisahkan context berdasarkan frekuensi pembaruan.

## Modelkan state, bukan boolean

Sumber bug yang umum adalah sekelompok boolean yang bisa saling bertentangan:

```ts
// Mudah salah
type RequestState = {
  isLoading: boolean;
  isError: boolean;
  data?: User;
};
```

Union terdiskriminasi membuat state yang mustahil menjadi mustahil:

```ts
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: User };
```

Kompiler kini memaksa setiap konsumen menangani tiap kasus. Ini salah satu refactor dengan daya ungkit tertinggi di basis kode React.

## Turunkan, jangan sinkronkan

Jika sebuah nilai bisa dihitung dari state yang ada, hitung saat render. `useEffect` yang menyalin state ke state lain adalah bau: ia menambah satu render, bisa berkedip, dan menciptakan dua sumber kebenaran.

```tsx
const visibleArticles = useMemo(
  () => articles.filter((article) => article.category === category),
  [articles, category],
);
```

`useMemo` untuk derivasi yang mahal, bukan untuk kebenaran. Filter sederhana bisa dijalankan setiap render tanpa masalah.

## Daftar periksa keputusan

- Bisakah state ini diturunkan? Maka jangan simpan.
- Haruskah ia bertahan setelah refresh? Taruh di URL.
- Apakah ia milik server? Ambil di server.
- Apakah hanya satu subtree yang peduli? Biarkan lokal.
- Apakah ia mengoordinasikan editor yang berjauhan? Gunakan store kecil dengan aksi eksplisit.
- Bisakah kombinasi tidak valid muncul? Ganti boolean dengan union.

Manajemen state sebagian besar soal penempatan. Taruh setiap bagian di tempat yang alaminya, dan library menjadi detail implementasi alih-alih keputusan arsitektur.
