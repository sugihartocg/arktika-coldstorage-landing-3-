---
type: prd
project: Arktika Cold Storage
status: draft-v2
updated: 2026-11-22
tags: [vibecoding, prd, studycase]
---

# PRD - Arktika Cold Storage

> PRD sengaja ringkas. Dokumen yang lebih penting adalah [[Design.md - Arktika]]. Jika PRD dan design.md bertentangan soal tampilan, **design.md menang**. Jika bertentangan soal fitur dan scope, PRD menang.
> Hierarki: [[Anchor - Arktika Cold Storage]] = sumber kebenaran bisnis, stack, dan aturan AI. PRD = fitur, scope, urutan build. design.md = tampilan. Ada **tiga penyimpangan sadar** dari Anchor v4 (gambar, alur build, urutan baca). Lihat bagian 12.

## 1. Ringkasan

Website company profile + lead-gen untuk **PT Arktika Solusi Pendingin** (fiktif, studycase), kontraktor cold room di Medan. Target pembeli B2B. Website harus meyakinkan **tanpa perlu menghubungi dulu**, lalu mengarahkan pengunjung ke kontak dengan satu klik.

Studycase ini juga menguji proses: apakah vibe coding dengan dokumen desain yang tegas (design.md + referensi terekstrak) menghasilkan situs yang konsisten tanpa banyak revisi.

**Batasan dari Anchor:** biaya Rp 0, memakai model gratis (sekaligus menguji kemampuan Antigravity versi gratis), tanpa backend dan database, deploy GitHub → Cloudflare Pages. Hasil boleh masuk portofolio sebagai contoh website B2B lead-gen.

## 2. Tiga Lini Layanan

|Lini|Dijual sebagai|
|---|---|
|Pembuatan & instalasi cold room|Proyek (penawaran)|
|Service & maintenance|Kontrak/panggilan, ada jalur darurat|
|Sparepart|Permintaan harga via WA|

Area layanan dan profil perusahaan mengikuti [[Company Profile - Arktika Solusi Pendingin]].

## 3. Pengguna dan Aksi Utama

| Pengguna                                                            | Kebutuhan                                         | Aksi yang diinginkan                           |
| ------------------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| Pembeli proyek (distributor, pabrik, hotel/resto, retail, logistik) | Yakin vendor kredibel, paham teknis, proses jelas | Isi form hero atau kirim estimasi via WhatsApp |
| Pengelola fasilitas yang butuh service                              | Respons cepat saat unit bermasalah                | Telepon/WA Service Darurat                     |
| Teknisi atau purchasing yang butuh sparepart                        | Tahu apakah tersedia dan cara pesan               | WA permintaan harga                            |

## 4. Tujuan dan Ukuran Keberhasilan

|Tujuan|Ukuran (studycase)|
|---|---|
|Kepercayaan terbentuk sebelum kontak|Beranda memuat angka bukti, testimoni, pengaplikasian, alur kerja, portofolio|
|Jelas dalam 5 detik|Hero menyatakan: kontraktor cold room di Medan, bisa bangun, service, dan sparepart|
|SEO lokal Medan|Title, meta description, dan heading memuat Medan + layanan; sitemap ada; tetap `noindex` selama studycase|
|Kontak mudah|CTA konsultasi terlihat tanpa scroll di desktop dan mobile 360px|
|Kualitas teknis|Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 90|
|Konsistensi desain|Nol hex/px di luar token design.md (dicek dengan pencarian di kode)|
|Efisiensi proses|Revisi per sesi build ≤ 2 putaran|

Konversi nyata tidak bisa diukur karena data dan nomor dummy.

## 5. Scope MVP

### 5.1 Halaman

|Prioritas|Halaman|Isi|
|---|---|---|
|P0|`/` Beranda|13 blok sesuai design.md bagian 4|
|P0|`/kontak`|Form proyek, WA Service/Sparepart, jam, alamat, peta placeholder|
|P0|`/layanan/[slug]`|3 halaman: instalasi, service, sparepart|
|P1|`/spesifikasi`|Tabel Chiller, Cold Storage, Blast Freezer|
|P1|`/portofolio` dan `/portofolio/[slug]`|3 proyek contoh|
|P2|`/tentang`, `/404`|Cerita singkat, angka, tim|

### 5.2 Fitur

|Prioritas|Fitur|Perilaku|
|---|---|---|
|P0|Form hero → WhatsApp|Validasi di klien, lalu membuka `wa.me` dengan pesan terisi (nama, perusahaan, jenis ruang). Tanpa backend|
|P0|Sticky bar mobile|WA Sales dan Service Darurat selalu terlihat <768px|
|P0|Topbar Service Darurat|Nomor telepon dan WA terlihat di semua halaman|
|P0|Kalkulator estimasi|Input P×L×T (m), jenis ruang, produk. Output volume (m³), suhu target (°C), kapasitas kasar (ton) + disclaimer, tombol kirim hasil ke WA|
|P0|Testimoni, angka, strip sektor|Semua dummy dan bertanda "CONTOH"|
|P0|Logic terpisah dari UI|`src/lib/estimasiRuang.ts` dan `src/lib/buatPesanWA.ts`, masing-masing dengan test|
|P1|Alur kerja 6 langkah|Dengan durasi dan keluaran per langkah|
|P1|FAQ accordion|6 pertanyaan, bisa dibuka dengan keyboard|
|P1|Filter portofolio|Chip sektor, tanpa pustaka berat|
|P1|SEO lokal Medan: metadata per halaman, `@astrojs/sitemap`, `robots`|Lengkap, tetapi `site.json.indexable = false` (meta `noindex`) sampai data nyata ada|

### 5.3 Aturan Kalkulator

- Volume = P × L × T.
- Suhu target indikatif: Chiller 0 sampai 5°C, Cold Storage −18 sampai −25°C, Blast Freezer −30 sampai −40°C.
- Kapasitas kasar memakai satu faktor tetap per jenis ruang yang disimpan di `src/data/kalkulator.json`, dengan field `catatan` berisi "asumsi, bukan data teknis". Angka akhir ditetapkan di `content.md` bila dibuat, jika tidak, Antigravity menetapkan nilai wajar.
- Hasil selalu berlabel estimasi awal, bukan penawaran.

## 6. Di Luar Scope (sengaja)

|Tidak dikerjakan|Alasan|
|---|---|
|CMS, login, dashboard admin|Studycase statis|
|Backend, database, pengiriman email|Form memakai WhatsApp|
|Multi-bahasa|Satu bahasa: Indonesia formal-ringan|
|Mode gelap|Di luar scope|
|E-commerce sparepart, pembayaran|Hanya permintaan harga|
|Foto yang di-generate AI|Semua foto memakai `ImagePlaceholder` sampai foto asli ada. **Menggantikan Anchor §6** yang mengizinkan Antigravity memilih/membuat gambar (lihat bagian 12)|
|Animasi kompleks, 3D|Bertentangan dengan "UX simpel"|

## 7. Alur Pengguna Utama

| Alur            | Langkah                                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Proyek baru     | Beranda → membaca bukti (angka, pengaplikasian, testimoni) → isi form hero atau kalkulator → WhatsApp terbuka dengan pesan terisi |
| Service darurat | Topbar/sticky bar → telepon atau WA Service                                                                                       |
| Sparepart       | Layanan Sparepart → WA permintaan harga                                                                                           |
| Riset mendalam  | Beranda → Portofolio → proyek → Spesifikasi → Kontak                                                                              |

## 8. Data dan Konten

|Aturan|Detail|
|---|---|
|Semua data fiktif|Perusahaan klien, nama orang, angka, nomor telepon, alamat. Diberi flag `isDummy` dan tampilan "CONTOH"|
|Tanpa merek atau sertifikasi nyata|Jangan menyebut merek kompresor, lembaga sertifikasi, atau klien nyata|
|Konten terpisah dari kode|Semua teks di `src/data/` (JSON): `site.json`, `kalkulator.json`, `layanan.json`, `aplikasi.json`, `alurKerja.json`, `portofolio.json`, `testimoni.json`, `faq.json`. Tidak ada hardcode teks di komponen|
|Nomor kontak|Satu berkas: `src/data/site.json` (WA Sales, WA Service, telepon darurat, alamat, flag `indexable`)|
|Copy|Anchor mengizinkan Antigravity menyusun data dummy. Jadi `src/data/` diisi Antigravity mengikuti aturan di atas. `content.md` hanya dibuat bila kamu ingin mengontrol copy lebih dulu. Bahasa Indonesia formal-ringan|

## 9. Teknis

Sesuai [[Anchor - Arktika Cold Storage]] §6 dan §7. Ringkasan agar PRD berdiri sendiri:

|Aspek|Usulan|
|---|---|
|Framework|Astro v7+ (versi terbaru), output statis|
|Gaya|Tailwind CSS v4 via `@tailwindcss/vite`. **Tanpa** `@astrojs/tailwind` dan `tailwind.config.*`. Token di `src/styles/global.css` (`@theme static`), isinya mengikuti design.md bagian 2.6|
|Font|Plus Jakarta Sans dan IBM Plex Mono, dimuat dengan `font-display: swap`|
|Ikon|SVG inline bergaya Lucide (stroke 1.75). Bila memakai paket ikon, sebutkan alasannya karena Anchor membatasi dependency|
|Interaktivitas|Seminimal mungkin: kalkulator, form, accordion, scroll-snap testimoni|
|Konten|Semua data di `src/data/` (JSON): `site.json`, `layanan.json`, `aplikasi.json`, `kalkulator.json`, `alurKerja.json`, `portofolio.json`, `testimoni.json`, `faq.json`. Tidak ada Content Collections.|
|Gambar|`ImagePlaceholder` dulu. Foto asli kelak di `src/assets/images/` lewat `astro:assets`|
|Dependency|`tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`. Tambahan boleh bila perlu, sebutkan alasannya|
|Test|`src/lib/` (kalkulator dan pesan WA) wajib punya test|
|Deploy|GitHub → Cloudflare Pages. Tanpa backend dan database. `noindex` lewat `site.json.indexable = false`|

## 10. Kriteria Penerimaan

- [ ] Semua halaman P0 selesai dan berjalan di 360, 768, 1280px
- [ ] Hanya token design.md yang dipakai
- [ ] Tombol oranye selalu berteks navy
- [ ] Semua input berlabel terlihat, error terbaca tanpa bergantung warna
- [ ] Form hero membuka WhatsApp dengan pesan terisi dan tervalidasi
- [ ] Kalkulator menghitung benar dan menampilkan disclaimer
- [ ] Semua data dummy bertanda, situs `noindex`
- [ ] Lighthouse sesuai bagian 4
- [ ] Test `utils` lulus dan `build` sukses tanpa error (Anchor §7 butir 8)
- [ ] Tidak ada foto asli atau generate, hanya `ImagePlaceholder`

## 11. Rencana Build Bertahap

**Satu sesi = satu room Antigravity.** Jangan membangun seluruh situs dalam satu eksekusi. **Menggantikan Anchor §6** ("seluruh website dalam satu eksekusi"). Alasan: model gratis punya batas kuota dan konteks, dan satu eksekusi besar sulit direview. Tiap sesi dimulai dengan menyuruh agent membaca Anchor §7, design.md (bagian terkait), dan PRD ini, dan diakhiri dengan checklist design.md bagian 9 plus test dan build.

|Sesi|Isi|Selesai ketika|
|---|---|---|
|S0|Setup proyek, `global.css` token, `BaseLayout`, Topbar, Navbar, Footer, StickyMobileBar, `ImagePlaceholder`, tombol dan form dasar|Halaman kosong tampil benar di 360 dan 1280px|
|S1|Beranda blok 3 sampai 5: hero + form, trust bar, layanan. Termasuk `buatPesanWA.js` + test dan `src/data/site.json`|Form membuka WA, test lulus|
|S2|Beranda blok 6 sampai 8: pengaplikasian, kalkulator, alur kerja. Termasuk `estimasiRuang.js` + test|Kalkulator benar, test lulus|
|S3|Beranda blok 9 sampai 12: portofolio, testimoni, FAQ, CTA penutup|Beranda lengkap|
|S4|`/layanan/[slug]` dan `/spesifikasi`|Tabel spesifikasi responsif|
|S5|`/portofolio`, `/tentang`, `/kontak`, `/404`|Semua rute P0 dan P1 hidup|
|S6|SEO dasar (`noindex`), aksesibilitas, QA 360px, Lighthouse, deploy|Kriteria penerimaan lulus|
|Manual|Sugiharto mengganti `ImagePlaceholder` dengan foto asli|Di luar sesi AI|

## 12. Keputusan Terbuka

|Keputusan|Default yang dipakai|Kapan diputuskan|
|---|---|---|
|Aksen oranye safety `#FF6B1A`|Dipakai|Sebelum S0, kecuali kamu mau warna lain|
|Tombol radius 10px, bukan pill ala Conoz|Radius 10px|Sebelum S0|
|Stack|Mengikuti Anchor §6 (sudah selaras di bagian 9)|Selesai|
|Foto: Anchor v4 mengizinkan Antigravity memilih/membuat gambar, PRD memakai `ImagePlaceholder`|PRD (placeholder)|Sebelum S0, perbarui Anchor §6|
|Alur build: Anchor v4 satu eksekusi, PRD 7 sesi|PRD (7 sesi)|Sebelum S0, perbarui Anchor §6|
|Urutan baca Anchor menunjuk dokumen yang sudah tidak ada (Implementation Plan, Design System, Tokens, Reference and Image Plan)|Ganti: Anchor → PRD → design.md → Reference Conoz|Sebelum S0, perbarui Anchor header dan §5 §9|
|Nomor WA, alamat, angka bukti|Dummy, disusun Antigravity di `src/data/`|S1|
|Rumus kapasitas kalkulator|Faktor asumsi di `src/data/kalkulator.json`|S2|

## Related

[[Design.md - Arktika]] · [[Reference - Conoz UI Extraction]] · [[Anchor - Arktika Cold Storage]] · [[Company Profile - Arktika Solusi Pendingin]]