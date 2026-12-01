# Facebook captions

<!-- sap-project-granite-source-code-breach.md · 2026-12-01 -->
## Caption panjang (Bahasa Indonesia)
```text
SAP membenarkan insiden keamanan setelah peretas dilaporkan menyalin dan mengubah kode sumbernya di GitHub — memakai token autentikasi karyawan yang dicuri.

Yang sudah dikonfirmasi:
✅ SAP menyebut tidak ada bukti akses ke data bisnis pelanggan

Yang belum dijawab:
❓ Repositori mana yang terdampak
❓ Bagaimana token itu dicuri
❓ Apakah kode yang diubah sampai ke perangkat lunak yang dijalankan pelanggan

Handelsblatt melaporkan SAP mengganti kunci penandatanganan, membatasi akses GitHub, dan menghentikan sementara operasi pengembangan otomatis. SAP belum mengonfirmasi rincian itu.

Inti masalahnya bukan cuma kebocoran data, tapi integritas kode. Tanda tangan digital membuktikan siapa yang menandatangani — bukan bahwa kodenya bersih sebelum ditandatangani. Itu pelajaran SolarWinds yang masih relevan.

Kami susun linimasa insiden "Project Granite", pisahkan klaim terkonfirmasi dari yang masih dugaan, dan rangkum langkah konkret untuk pelanggan SAP.

Analisis lengkap (9 menit baca):
👉 https://tech-pulse-daily-two.vercel.app/articles/sap-project-granite-source-code-breach

#SAP #KeamananSiber #GitHub #RantaiPasok #ProjectGranite #TechPulse
```

## Caption pendek (Bahasa Indonesia)
```text
Token GitHub karyawan SAP dicuri, kode sumber disalin dan diubah. SAP bilang data pelanggan aman — tapi integritas kode masih tanda tanya besar.

👉 https://tech-pulse-daily-two.vercel.app/articles/sap-project-granite-source-code-breach

#SAP #KeamananSiber #ProjectGranite
```

## Komentar pertama (opsional, untuk pelanggan SAP)
```text
Checklist singkat dari rekomendasi Onapsis:

1. Pakai perangkat lunak SAP hanya dari kanal resmi
2. Verifikasi tanda tangan lewat kanal SAP, pantau perubahan signing key
3. Pin pustaka dan perkakas build SAP ke versi stabil
4. Jangan biarkan CI/CD memperbarui dependensi tanpa tinjauan
5. Hentikan sementara Dependabot/Renovate untuk paket SAP

Plus: audit log GitHub untuk penggunaan token tak terduga, cabut token yang tidak terpakai, dan perpendek masa hidupnya.
```

## Long caption (English)
```text
SAP has confirmed a security incident after attackers reportedly copied and modified its source code on GitHub — using stolen employee authentication tokens.

Confirmed: SAP says it has found no evidence that customer business data was accessed.

Still unanswered: which repositories were hit, how the tokens were stolen, and whether altered code reached anything customers actually run.

Handelsblatt reports SAP replaced signing keys, restricted GitHub access and paused automated development. SAP has not confirmed those details.

The real issue is code integrity, not just data loss. A digital signature proves who signed an artefact — not that the code was clean before it was signed. That is the SolarWinds lesson, and it still applies.

We mapped the "Project Granite" timeline, separated confirmed facts from reported claims, and summarised what SAP customers should verify now.

Full analysis (9 min read):
👉 https://tech-pulse-daily-two.vercel.app/articles/sap-project-granite-source-code-breach

#SAP #CyberSecurity #GitHub #SupplyChainSecurity #ProjectGranite #TechPulse
```

## Short caption (English)
```text
Stolen GitHub tokens. Source code copied and altered. SAP says customer data is safe — but the integrity of the code it ships is still an open question.

👉 https://tech-pulse-daily-two.vercel.app/articles/sap-project-granite-source-code-breach

#SAP #CyberSecurity #ProjectGranite
```
