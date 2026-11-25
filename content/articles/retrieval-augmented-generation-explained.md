---
title: "Cara Kerja Retrieval-Augmented Generation Sebenarnya"
slug: "retrieval-augmented-generation-explained"
description: "Panduan mendasar atas pipeline RAG, dari chunking dan embedding hingga evaluasi dan mode kegagalan yang diam-diam merusak sistem produksi."
category: "Kecerdasan Artifisial"
tags:
  - RAG
  - LLM
  - Embedding
  - Pencarian
author: "TechPulse Admin"
publishedAt: "2026-11-10"
updatedAt: "2026-11-11"
featured: true
popular: true
popularRank: 1
coverImage: "/images/articles/retrieval-augmented-generation-explained.png"
coverImageAlt: "Ilustrasi abstrak dokumen mengalir ke jaringan neural"
readingTime: 9
draft: false
---

# Cara Kerja Retrieval-Augmented Generation Sebenarnya

Retrieval-augmented generation, atau RAG, sering digambarkan sebagai memberi model bahasa "akses ke dokumen Anda." Deskripsi itu benar secara teknis dan menyesatkan secara praktis. Sistem RAG adalah mesin pencari, penyusun prompt, dan model bahasa yang bekerja bersama di bawah anggaran latensi. Ketika ia mengecewakan, penyebabnya biasanya retrieval, bukan generation.

Panduan ini menelusuri arsitekturnya sebagaimana engineer benar-benar membangunnya, dengan trade-off yang penting di produksi.

## Pipeline-nya, tanpa pemasaran

Permintaan RAG yang khas punya lima tahap:

1. **Normalkan pertanyaannya.** Tulis ulang pertanyaan lanjutan menjadi kueri mandiri dan perluas sinonim yang jelas.
2. **Ambil kandidat.** Jalankan pencarian leksikal dan vektor, lalu gabungkan hasilnya.
3. **Rerank.** Nilai daftar pendek dengan cross-encoder atau model domain yang lebih kecil.
4. **Susun konteks.** Pilih petikan, buang duplikatnya, dan lampirkan metadata sumber.
5. **Hasilkan dengan sitasi.** Minta model menjawab hanya dari konteks yang diberikan dan menyebut sumbernya.

Setiap tahap punya tingkat kegagalan terukur. Jika Anda hanya mengevaluasi jawaban akhir, Anda tidak bisa membedakan apakah model mengabaikan petikan bagus atau tidak pernah menerimanya.

> Sistem RAG hanya sebaik konteks yang Anda berikan. Kualitas generation berada di hilir kualitas retrieval.

## Chunking adalah keputusan produk

Ukuran chunk mengendalikan apa yang bisa dijelaskan sebuah petikan. Chunk kecil meningkatkan presisi tetapi mencabut definisi di sekitarnya. Chunk besar menjaga konteks tetapi mengencerkan embedding dan memboroskan token.

| Strategi | Kekuatan | Kelemahan |
| --- | --- | --- |
| Jendela tetap 300 token | Sederhana, biaya terprediksi | Memotong tabel dan kode |
| Bagian sadar judul | Menjaga unit semantik utuh | Panjangnya tidak seragam |
| Jendela kalimat dengan tumpang tindih | Recall baik pada prosa | Konteks duplikat |
| Chunk induk-anak | Retrieval presisi, konteks kaya | Indeks lebih kompleks |

Untuk dokumentasi, chunk sadar judul biasanya mengalahkan jendela tetap. Untuk tiket dukungan dan log obrolan, jendela lebih kecil dengan tumpang tindih cenderung lebih baik karena jawaban bergunanya bersifat lokal.

```python
def chunk_by_heading(markdown: str, max_tokens: int = 400) -> list[dict]:
    sections, current = [], {"heading": "intro", "body": []}

    for line in markdown.splitlines():
        if line.startswith("## ") and current["body"]:
            sections.append(current)
            current = {"heading": line[3:], "body": []}
        current["body"].append(line)

    sections.append(current)
    return [
        {
            "heading": section["heading"],
            "text": "\n".join(section["body"]).strip()[: max_tokens * 4],
        }
        for section in sections
        if section["body"]
    ]
```

Pengirisan berdasarkan karakter hanyalah proksi kasar untuk token. Di produksi, ukur token dengan tokenizer yang sama yang dipakai modelnya.

## Retrieval hibrida membenarkan kompleksitasnya

Embedding padat bagus untuk parafrase. Pencarian kata kunci bagus untuk pengenal persis: kode error, nama produk, tanda tangan fungsi. Sebagian besar korpus nyata butuh keduanya.

Default yang praktis adalah reciprocal rank fusion (RRF), yang menggabungkan daftar berperingkat tanpa perlu skor terkalibrasi:

```text
score(d) = Σ 1 / (k + rank_i(d))
```

Gunakan `k = 60` sebagai titik awal, ambil 50 kandidat dari setiap retriever, dan rerank 20 teratas. Ini murah, tangguh, dan mudah dijelaskan ke anggota tim lain.

## Evaluasi retrieval sebelum menyetel prompt

Bangun kumpulan evaluasi kecil dari pertanyaan nyata. Untuk setiap pertanyaan, tandai dokumen yang memuat jawabannya. Lalu ukur:

- **Recall@k** — apakah petikan yang benar muncul di *k* hasil teratas?
- **Mean reciprocal rank** — seberapa tinggi peringkat petikan benar yang pertama?
- **Kedasan jawaban** — apakah setiap klaim memetakan ke sumber yang diambil?
- **Tingkat abstensi** — seberapa sering sistem dengan benar mengatakan tidak tahu?

Perubahan prompt yang meningkatkan kefasihan sambil menurunkan recall bukan peningkatan. Lacak setiap tahap secara terpisah.

## Mode kegagalan yang penting

**Pengenceran konteks.** Sepuluh petikan biasa-biasa saja bisa mengubur satu yang penting. Reranking dan anggaran konteks yang ketat memperbaiki lebih banyak sistem daripada model yang lebih besar.

**Indeks basi.** Dokumen berubah dan penghapusan terlewat. Perlakukan ingestion sebagai pipeline dengan observabilitas, bukan skrip sekali jalan.

**Teater sitasi.** Sitasi yang tidak mendukung kalimatnya lebih buruk daripada tanpa sitasi. Validasi bahwa rentang yang dikutip benar-benar muncul di sumbernya.

**Pertanyaan tak terjawab.** Jika korpus tidak memuat jawabannya, perilaku yang benar adalah abstensi. Tambahkan instruksi eksplisit dan ujilah.

## Titik awal yang pragmatis

Rilis versi paling sederhana yang bisa dievaluasi: chunk sadar judul, retrieval hibrida, RRF, satu reranker, dan lima sampai sepuluh petikan sumber. Instrumentasikan setiap tahap. Baru setelah itu pertimbangkan penulisan ulang kueri, retrieval graf, atau fine-tuning.

RAG bukan fitur yang Anda tempelkan ke model. Ia adalah produk retrieval dengan antarmuka generation. Tim yang memperlakukannya begitu mendapat jawaban yang bisa mereka pertahankan — dan pengguna merasakan bedanya.
