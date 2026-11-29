---
project: Arktika Cold Storage
status: draft-v3
tags:
  - vibecoding
  - prd
  - studycase
type: prd
updated: 2026-11-29
---

# PRD - Arktika Cold Storage

> PRD sengaja ringkas. **Anchor tidak dipakai lagi** (usang). PRD ini berdiri sendiri untuk bisnis, scope, teknis, dan aturan AI.
> **Hierarki dokumen:** PRD = fitur, scope, teknis, urutan build, aturan AI. [[Design.md]] = tampilan, komponen, token. [[SITEMAP]] = urutan section dan CTA per halaman. Bila PRD dan design.md bertentangan soal tampilan, **design.md menang**. Bila bertentangan soal fitur dan scope, **PRD menang**. Profil perusahaan: [[Company Profile - Arktika Solusi Pendingin]].

## 1. Ringkasan

Website company profile + lead-gen **multi-halaman** untuk **PT Arktika Solusi Pendingin** (fiktif, studycase), kontraktor cold room di Medan, melayani Sumatera Utara dan Aceh. Target pembeli B2B: distributor daging/ikan beku, pemilik cold storage logistik, pabrik farmasi dan makanan, hotel/restoran besar, supermarket. Mereka membandingkan vendor: cek spesifikasi, portofolio, kecepatan respon. Website harus meyakinkan **tanpa perlu menghubungi dulu**, lalu mengarahkan ke kontak dengan satu klik.

Studycase ini juga menguji proses: apakah vibe coding dengan dokumen desain yang tegas menghasilkan situs konsisten dengan sedikit revisi.

**Batasan:** biaya Rp 0, model gratis (sekaligus menguji kemampuan Antigravity versi gratis), tanpa backend dan database, deploy GitHub → Cloudflare Pages. Hasil boleh masuk portofolio sebagai contoh website B2B lead-gen.

## 2. Tiga Lini Layanan

|Lini|Dijual sebagai|
|---|---|
|Pembuatan & instalasi cold room|Proyek (penawaran)|
|Service & maintenance|Kontrak/panggilan, ada jalur darurat|
|Sparepart|Permintaan harga via WA|

## 3. Pengguna dan Aksi Utama

| Pengguna | Kebutuhan | Aksi yang diinginkan |
| --- | --- | --- |
| Pembeli proyek | Yakin vendor kredibel, paham teknis, proses jelas | Isi form hero (atau form di `/kontak`) |
| Pengelola fasilitas yang butuh service | Respons cepat saat unit bermasalah | Telepon/WA Service Darurat |
| Teknisi atau purchasing yang butuh sparepart | Tahu apakah tersedia dan cara pesan | WA permintaan harga |

**Titik konversi hanya dua di beranda:** form hero dan penutup. Kalkulator adalah **alat bantu**, bukan titik konversi.

## 4. Tujuan dan Ukuran Keberhasilan

|Tujuan|Ukuran (studycase)|
|---|---|
|Kepercayaan terbentuk sebelum kontak|Beranda memuat angka bukti, testimoni, pengaplikasian, alur kerja, portofolio|
|Jelas dalam 5 detik|Hero menyatakan: kontraktor cold room di Medan, bisa bangun, service, dan sparepart|
|SEO lokal Medan|Title, meta description, dan heading memuat Medan + layanan; sitemap ada; tetap `noindex` selama studycase|
|Kontak mudah|CTA konsultasi terlihat tanpa scroll di desktop dan mobile 360px|
|Kualitas teknis|Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 90|
|Konsistensi desain|Nol hex/px/rgb di luar token design.md (dicek dengan perintah di design.md bagian 13)|
|Efisiensi proses|Revisi per sesi build ≤ 2 putaran|

Konversi nyata tidak bisa diukur karena data dan nomor dummy.

## 5. Scope MVP

### 5.1 Halaman (multi-halaman, rute final)

|Prioritas|Halaman|Isi|
|---|---|---|
|P0|`/` Beranda|13 blok sesuai design.md bagian 8 dan SITEMAP|
|P0|`/kontak`|Form proyek, WA Service/Sparepart, jam, alamat, peta placeholder|
|P0|`/layanan/instalasi`, `/layanan/service`, `/layanan/sparepart`|3 halaman layanan|
|P1|`/spesifikasi`|Tabel Chiller, Cold Storage, Blast Freezer|
|P1|`/portofolio` dan `/portofolio/[slug]`|3 proyek contoh|
|P2|`/tentang`, `/404`|Cerita singkat, angka, tim|

**Navigasi memakai rute final sejak S0.** Tidak ada anchor sementara sebagai pengganti halaman. Rute yang belum dibangun boleh menghasilkan 404 sampai sesinya selesai (S4-S5). Tautan ke blok beranda dari halaman lain ditulis `/#layanan`, `/#kalkulator`, `/#kontak`.

### 5.2 Fitur

|Prioritas|Fitur|Perilaku|
|---|---|---|
|P0|Form hero → WhatsApp|Validasi di klien, lalu membuka `wa.me` dengan pesan terisi (nama, perusahaan, jenis ruang). Tanpa backend. Form yang sama dipakai di `/kontak`|
|P0|Sticky bar mobile|WA Sales dan Service Darurat selalu terlihat <768px|
|P0|Topbar Service Darurat|Nomor telepon dan WA terlihat di semua halaman (desktop)|
|P0|Kalkulator estimasi (**alat bantu**)|Input P×L×T (m), jenis ruang, produk. Output volume (m³), suhu target (°C), kapasitas kasar (ton) + disclaimer. Tombol kirim hasil ke WA berupa tombol sekunder, bukan primary|
|P0|Testimoni, angka, strip sektor|Semua dummy dan bertanda "CONTOH"|
|P0|Logic terpisah dari UI|`src/lib/estimasiRuang.ts` dan `src/lib/buatPesanWA.ts`, masing-masing dengan test|
|P1|Alur kerja 6 langkah|Dengan durasi dan keluaran per langkah|
|P1|FAQ accordion|6 pertanyaan, bisa dibuka dengan keyboard|
|P1|Filter portofolio|Chip sektor, tanpa pustaka berat|
|P1|SEO lokal Medan|Metadata per halaman, `@astrojs/sitemap`, `robots`. Lengkap, tetapi `site.json.indexable = false` (meta `noindex`) sampai data nyata ada|

### 5.3 Aturan Kalkulator

- Volume = P × L × T.
- Suhu target indikatif: Chiller 0 sampai 5°C, Cold Storage −18 sampai −25°C, Blast Freezer −30 sampai −40°C.
- Kapasitas kasar memakai satu faktor tetap per jenis ruang di `src/data/kalkulator.json`, dengan field `catatan` berisi "asumsi, bukan data teknis". Nilai wajar ditetapkan Antigravity.
- Hasil selalu berlabel estimasi awal, bukan penawaran. Kalkulator tidak menampilkan harga.

## 6. Di Luar Scope (sengaja)

|Tidak dikerjakan|Alasan|
|---|---|
|CMS, login, dashboard admin|Studycase statis|
|Backend, database, pengiriman email|Form memakai WhatsApp|
|Multi-bahasa|Satu bahasa: Indonesia formal-ringan|
|Mode gelap|Di luar scope|
|E-commerce sparepart, pembayaran|Hanya permintaan harga|
|Foto yang di-generate AI|Semua foto memakai `ImagePlaceholder` sampai foto asli ada. Antigravity tidak memilih, mengunduh, atau membuat gambar|
|Animasi kompleks, 3D|Bertentangan dengan "UX simpel"|

## 7. Alur Pengguna Utama

| Alur | Langkah |
| --- | --- |
| Proyek baru | Beranda → membaca bukti (angka, pengaplikasian, testimoni) → isi form hero → WhatsApp terbuka dengan pesan terisi. Kalkulator opsional di tengah jalan |
| Service darurat | Topbar/sticky bar → telepon atau WA Service |
| Sparepart | `/layanan/sparepart` → WA permintaan harga |
| Riset mendalam | Beranda → Portofolio → proyek → Spesifikasi → Kontak |

## 8. Data dan Konten

|Aturan|Detail|
|---|---|
|Semua data fiktif|Perusahaan klien, nama orang, angka, nomor telepon, alamat. Diberi flag `isDummy` dan tampilan "CONTOH"|
|Tanpa merek atau sertifikasi nyata|Jangan menyebut merek kompresor, lembaga sertifikasi, atau klien nyata|
|Konten terpisah dari kode|Semua teks di `src/data/` (JSON): `site.json`, `kalkulator.json`, `layanan.json`, `aplikasi.json`, `alurKerja.json`, `portofolio.json`, `testimoni.json`, `faq.json`. Tanpa hardcode teks di komponen. Tanpa Content Collections|
|Nomor kontak|Satu berkas: `src/data/site.json` (WA Sales, WA Service, telepon darurat, alamat, flag `indexable`)|
|Copy|Antigravity menyusun data dummy di `src/data/`. Bahasa Indonesia formal-ringan. `content.md` hanya dibuat bila ingin mengontrol copy lebih dulu|

## 9. Teknis

| Aspek | Keputusan |
| --- | --- |
| Framework | Astro (versi stabil terbaru), output statis |
| Gaya | Tailwind CSS v4 via `@tailwindcss/vite`. **Tanpa** `@astrojs/tailwind` dan `tailwind.config.*`. Token di `src/styles/global.css` (`@theme static`), isinya mengikuti design.md bagian 2.7 |
| Font | Mengikuti design.md bagian 3 (Archivo, IBM Plex Sans, IBM Plex Mono), dimuat self-host dengan `font-display: swap`. Uji render dulu (design.md 3.4); fallback Plus Jakarta Sans bila ditolak |
| Ikon | SVG inline bergaya Lucide (stroke 1.75). Bila memakai paket ikon, sebutkan alasannya |
| Interaktivitas | Seminimal mungkin: kalkulator, form, accordion `<details>`, scroll-snap testimoni |
| Gambar | `ImagePlaceholder` dulu. Foto asli kelak di `src/assets/images/` lewat `astro:assets` |
| Dependency | `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`, paket font (fontsource). Tambahan lain boleh bila perlu, sebutkan alasannya |
| Test | `src/lib/` (kalkulator dan pesan WA) wajib punya test |
| Deploy | GitHub → Cloudflare Pages. `noindex` lewat `site.json.indexable = false` |

Struktur folder acuan:

```
src/
  assets/images/
  components/
  data/            (JSON, bagian 8)
  layouts/BaseLayout.astro
  lib/             (estimasiRuang.ts, buatPesanWA.ts + test)
  pages/           (index, kontak, layanan/[slug], spesifikasi, portofolio/index, portofolio/[slug], tentang, 404)
  styles/global.css
```

## 10. Aturan untuk AI (menggantikan Anchor §7)

1. Pakai token dari `global.css`. Tidak ada warna, ukuran, radius, atau font di luar token design.md.
2. Teks di atas tombol aksen berwarna navy (alias `on-accent`). Fokus keyboard tidak berwarna aksen.
3. Logic (kalkulator, pesan WA) dipisah dari UI di `src/lib/` dan diberi test.
4. Satu `h1` per halaman, heading berurutan, gambar ber-`alt`, input ber-`label`.
5. Dependency sesuai tabel bagian 9. Tambahan wajib disertai alasan.
6. Tidak memakai nama perusahaan, merek, atau lembaga sertifikasi nyata sebagai klaim.
7. `site.json.indexable` default `false` (meta `noindex`) selama studycase.
8. Selesai sesi: jalankan test dan build, cek tampilan 360px, jalankan checklist design.md bagian 13, lalu laporkan.

## 11. Kriteria Penerimaan

- [ ] Semua halaman P0 selesai dan berjalan di 360, 768, 1280px
- [ ] Navigasi memakai rute final, tidak ada tautan mati di akhir S5
- [ ] Hanya token design.md yang dipakai (empat perintah cek di design.md bagian 13 kosong)
- [ ] Tombol primary berteks navy; hanya satu primary per area
- [ ] Semua input berlabel terlihat, error terbaca tanpa bergantung warna
- [ ] Form hero membuka WhatsApp dengan pesan terisi dan tervalidasi
- [ ] Kalkulator menghitung benar, menampilkan disclaimer, dan bukan titik konversi
- [ ] Semua data dummy bertanda, situs `noindex`
- [ ] Lighthouse sesuai bagian 4
- [ ] Test `src/lib/` lulus dan `build` sukses tanpa error
- [ ] Tidak ada foto asli atau generate, hanya `ImagePlaceholder`

## 12. Rencana Build Bertahap

**Satu sesi = satu room Antigravity.** Jangan membangun seluruh situs dalam satu eksekusi: model gratis punya batas kuota dan konteks, dan satu eksekusi besar sulit direview. Tiap sesi dimulai dengan menyuruh agent membaca PRD ini (bagian 10), design.md (bagian terkait), dan SITEMAP, dan diakhiri dengan checklist design.md bagian 13 plus test dan build.

|Sesi|Isi|Selesai ketika|
|---|---|---|
|S0|Setup proyek, `global.css` token, `BaseLayout`, Topbar, Navbar (rute final), Footer, StickyMobileBar, `ImagePlaceholder`, tombol dan form dasar|Halaman kosong tampil benar di 360 dan 1280px|
|S1|Beranda blok 3 sampai 5: hero + form, proof bar, layanan. Termasuk `buatPesanWA.ts` + test dan `src/data/site.json`|Form membuka WA, test lulus|
|S2|Beranda blok 6 sampai 8: pengaplikasian, kalkulator, alur kerja. Termasuk `estimasiRuang.ts` + test|Kalkulator benar, test lulus|
|S3|Beranda blok 9 sampai 12: portofolio, testimoni, FAQ, penutup|Beranda lengkap|
|S4|`/layanan/[slug]` (3 halaman) dan `/spesifikasi`|Tabel spesifikasi responsif|
|S5|`/portofolio`, `/portofolio/[slug]`, `/tentang`, `/kontak`, `/404`|Semua rute P0, P1, P2 hidup|
|S6|SEO dasar (`noindex`), aksesibilitas, QA 360px, Lighthouse, deploy|Kriteria penerimaan lulus|
|Manual|Sugiharto mengganti `ImagePlaceholder` dengan foto asli|Di luar sesi AI|

## 13. Keputusan Terbuka dan Default

|Keputusan|Default yang dipakai|Kapan diputuskan|
|---|---|---|
|Font Archivo atau Plus Jakarta Sans|Archivo + IBM Plex (design.md bagian 3), uji render dulu|Sebelum S0|
|Aksen oranye safety|Dipakai|Sebelum S0|
|Tombol radius 10px, bukan pill|Radius `control`|Sebelum S0|
|CTA Navbar "Konsultasi"|Di beranda: scroll ke form hero. Di halaman lain: ke `/kontak`|S0|
|Slug layanan|`instalasi`, `service`, `sparepart`|S4|
|Nomor WA, alamat, angka bukti|Dummy, disusun Antigravity di `src/data/`|S1|
|Rumus kapasitas kalkulator|Faktor asumsi di `src/data/kalkulator.json`|S2|
|Berkas sitemap untuk halaman selain beranda|Belum ada|Sebelum S4|
