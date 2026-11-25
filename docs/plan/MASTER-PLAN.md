# Master Implementation Plan: Arktika Cold Storage Landing Page

**Goal:** Membangun landing page statis B2B company profile dan lead-generation untuk PT Arktika Solusi Pendingin (kontraktor cold storage Medan) menggunakan Astro, Tailwind CSS v4, dan Atomic Design dengan eksekusi bertahap modular (1 chat = 1 plan file) demi efisiensi credit/kuota Antigravity.

**Architecture:** SSG (Static Site Generation) berbasis Astro dengan pemisahan tegas antara UI (Atomic Design: atoms, molecules, organisms, layouts), Data (`src/data/*.json`), serta Business Logic (`src/lib/*.ts`). Tidak ada backend server atau database; formulir dan kalkulator bermuara ke integrasi link WhatsApp (`wa.me`).

**Tech Stack:** Astro v7+, Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript, Node Native Test Runner (`node:test`), Plus Jakarta Sans & IBM Plex Mono fonts.

**Spec:**
- [docs/PRD.md](../PRD.md)
- [docs/Design.md](../Design.md)
- [docs/ARCHITECTURE.md](../ARCHITECTURE.md)
- [docs/DECISIONS.md](../DECISIONS.md)

---

## Pembagian Scope Proyek (V1 vs V2)

Untuk memastikan rilis cepat, fokus konversi, serta penghematan credit AI, proyek dibagi menjadi dua fase rilis:

### Fase V1 (Fokus Landing Page 13 Blok & Konversi Inti)
- **Cakupan Sesi:** S0, S1a, S1b, S2, S3 + QA Ringkas.
- **Tujuan:** Menghasilkan halaman beranda `/` yang lengkap (13 blok), fungsional, dan dapat diuji.
- **Navigasi Navbar V1:** Menggunakan link anchor lokal dalam halaman (`#layanan`, `#kalkulator`, `#kontak`), **bukan** link ke halaman multi-page yang belum dibuat.
- **QA Ringkas V1:** Build lolos (`npm run build`), tidak ada overflow di layar mobile 360px, status SEO tetap `noindex`.

### Fase V2 (Multi-Page Expansion & QA Komprehensif)
- **Cakupan Sesi:** S4, S5, S6.
- **Tujuan:** Membangun halaman pendukung detail:
  - S4: `/layanan/[slug]` dan `/spesifikasi`.
  - S5: `/portofolio`, `/portofolio/[slug]`, `/tentang`, `/kontak`, `/404`.
  - S6: QA penuh, aksesibilitas keyboard & screen reader, audit Lighthouse (Perf ≥ 90, A11y ≥ 95, SEO ≥ 90), dan kesiapan deploy.

---

## Global Constraints

1. **Credit / Token Efficiency Rule:** Cara kerja bertahap dan presisi. **1 chat session = 1 file plan**.
2. **Pre-requisite Gate:** Jangan mulai coding sebelum file plan untuk sesi terkait disetujui. Ikuti panduan di [AGENTS.md](../../AGENTS.md).
3. **Atomic Design Hierarchy:** Komponen wajib terstruktur rapi: `atoms/` → `molecules/` → `organisms/` → `layouts/` → `pages/`.
4. **Strict Design Tokens:** Nol hex/px liar di luar token `docs/Design.md`. Komponen wajib memakai semantic alias (`bg-primary`, `text-on-accent`, `bg-bg-subtle`, dll).
5. **Token Touch Target & Anchor Spacing:**
   - Target sentuh interaktif wajib menggunakan token `--spacing-touch` (44px), bukan arbitrary value `min-h-[44px]`.
   - Scroll margin navigasi anchor wajib menggunakan token `--spacing-anchor` (96px), bukan arbitrary value `scroll-margin-top: 96px`.
6. **No Sticky-Breaking Overflow:** 
   - **DILARANG** menggunakan `overflow-x: hidden` pada `html`, `body`, atau container utama karena akan mematahkan perilaku `position: sticky` pada Navbar dan Topbar.
   - Jika terjadi overflow di mobile 360px, cari dan perbaiki elemen anak penyebabnya (misal: lebar fixed, padding berlebih). Jika isolasi overflow lokal mutlak dibutuhkan pada section tertentu, gunakan `overflow-x: clip`.
7. **Catatan Teknis Astro v7:**
   - Semua tag HTML harus tertutup dengan benar.
   - Nesting HTML harus valid sesuai spesifikasi browser (misal: dilarang menaruh `<div>` di dalam `<p>` karena browser akan memecah DOM secara tidak terduga).
   - Berhati-hati dengan spasi antar elemen inline (kompiler Astro dapat menghapus whitespace antar inline tags; gunakan margin eksplisit atau `&nbsp;` jika diperlukan).
8. **Color & Contrast Rules:** 
   - Teks di atas warna oranye (`accent`: `#FF6B1A`) **WAJIB Navy** (`navy-900`: `#0A2540`), DILARANG teks putih (rasio hanya 2.85:1).
   - Anggaran oranye: Maksimal 3 elemen oranye di viewport pertama desktop.
   - Ring fokus tidak boleh oranye (gunakan `navy-500` di latar terang, putih di latar gelap).
9. **No Real Data & No AI Image Generation:** Seluruh foto menggunakan komponen `ImagePlaceholder` dengan rasio aspek terkunci. Seluruh data fiktif bertanda flag `isDummy: true` dan badge "CONTOH".
10. **Zero Backend & Database:** Semua formulir dan kalkulator divalidasi di sisi klien dan mengarahkan ke link WhatsApp (`wa.me`).
11. **Minimal Dependencies:** Hanya menginstal paket esensial (`@tailwindcss/vite`, `tailwindcss`, `@astrojs/sitemap`). Gunakan inline SVG untuk ikon (gaya Lucide, stroke 1.75). Testing logic menggunakan Node.js Native Test Runner (`node:test`).

---

## Review Focus (5 Area Kritis Potensi Bug/Kegagalan)

1. **Format Nomor WhatsApp & URL Encoding:** Input nomor HP lokal Indonesia (`08...`, `+62...`, `62...`) harus dinormalisasi menjadi format internasional murni (`628...`) sebelum dimasukkan ke URL `wa.me`, dan pesan multi-baris harus di-encode dengan `encodeURIComponent` agar tidak rusak di browser/aplikasi WA.
2. **Perhitungan Kalkulator & Validasi Angka:** Input P × L × T harus menangani angka koma/titik Indonesia, nilai nol, negatif, dan NaN dengan aman tanpa memicu crash tampilan, serta menyertakan disclaimer tegas bahwa angka adalah estimasi kasar.
3. **Overflow Horizontal di Mobile 360px:** Telusuri elemen penyebab overflow (misal: min-width tabel, teks tanpa word-break, padding grid). Jangan menutupi bug dengan `overflow-x: hidden` di body yang merusak navbar sticky.
4. **Aksesibilitas Kontras & Touch Target:** Semua tombol dan link interaktif harus memenuhi `--spacing-touch` (44px) dan teks di atas tombol oranye wajib navy-900 demi memenuhi WCAG AA (5.45:1).
5. **Navbar Sticky vs Anchor Link Scrolling:** Ketika pengguna mengklik link navigasi dalam halaman (`#layanan`, `#kalkulator`, `#kontak`), target section harus memiliki token `--spacing-anchor` (96px) melalui class utility yang konsisten agar judul bagian tidak tertutup navbar.

---

## Arsitektur Proyek & Folder Structure

```
arktika-coldstorage-landing/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── atoms/               # Button, Input, Select, Badge, Chip, ImagePlaceholder, Icon
│   │   ├── molecules/           # FormField, StatCard, ServiceCard, StepCard, ApplicationCard,
│   │   │                        # ProjectCard, TestimonialCard, ContactCard, AccordionItem, StickyMobileBar
│   │   └── organisms/           # Topbar, Navbar, HeroSection, TrustBarSection, ServicesSection,
│   │                            # ApplicationsSection, CalculatorSection, WorkflowSection,
│   │                            # PortfolioSection, TestimonialsSection, FAQSection, ClosingCTASection, Footer
│   ├── layouts/
│   │   └── BaseLayout.astro     # Head metadata, font loading, Topbar, Navbar, Footer, StickyMobileBar
│   ├── pages/
│   │   ├── index.astro          # Beranda (13 blok V1)
│   │   ├── kontak.astro         # Halaman kontak (V2)
│   │   ├── spesifikasi.astro    # Tabel spesifikasi teknis (V2)
│   │   ├── tentang.astro        # Profil & tim (V2)
│   │   ├── 404.astro            # Halaman tidak ditemukan (V2)
│   │   ├── layanan/             # (V2)
│   │   │   └── [slug].astro     # 3 layanan: instalasi, service, sparepart
│   │   └── portofolio/          # (V2)
│   │       ├── index.astro      # Galeri portofolio + filter
│   │       └── [slug].astro     # Detail studi kasus proyek
│   ├── data/
│   │   ├── site.json            # Data kontak, WA sales, WA darurat, alamat, metadata
│   │   ├── kalkulator.json      # Asumsi faktor volume & kapasitas per jenis ruang
│   │   ├── layanan.json         # Data detail lini layanan
│   │   ├── aplikasi.json        # Data sektor industri aplikasi cold storage
│   │   ├── alurKerja.json       # 6 langkah alur pengerjaan
│   │   ├── portofolio.json      # Daftar proyek fiktif
│   │   ├── testimoni.json       # 6 testimoni dummy
│   │   └── faq.json             # 6 pertanyaan umum
│   ├── lib/
│   │   ├── buatPesanWA.ts       # Generator teks & link URL WhatsApp
│   │   ├── estimasiRuang.ts     # Formula kalkulator volume, suhu & estimasi tonase
│   │   └── formatters.ts        # Format angka Indonesia (titik/koma), minus U+2212
│   └── styles/
│       └── global.css           # Tailwind v4 @theme static & token semantic
├── tests/
│   ├── buatPesanWA.test.ts      # Unit test normalisasi nomor & format pesan WA
│   └── estimasiRuang.test.ts    # Unit test formula kalkulator
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   ├── PRD.md
│   ├── DESIGN.md
│   └── plan/                    # Folder eksekusi modular per room
│       ├── MASTER-PLAN.md       # Rencana utama proyek
│       ├── STATUS.md            # Dashboard status eksekusi
│       └── S0-setup-foundations.md
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Pembagian Sesi Modular

```mermaid
flowchart TD
    subgraph V1["Fase V1: Beranda 13 Blok & Konversi Inti"]
        S0["S0: Fondasi & Shell Layout<br/>(Tailwind v4, Tokens, Base UI)"] --> S1a["S1a: Hero Statis Visual<br/>(Visual Polish & Conoz Ref Check)"]
        S1a --> S1b["S1b: Form WA, Trust Bar, Layanan<br/>(Logic WA + Blok 3-5)"]
        S1b --> S2["S2: Aplikasi, Kalkulator, Alur Kerja<br/>(Logic Kalkulator + Blok 6-8)"]
        S2 --> S3["S3: Portofolio, Testimoni, FAQ, Footer<br/>(Blok 9-13 + QA Ringkas V1)"]
    end
    subgraph V2["Fase V2: Multi-Page & QA Komprehensif"]
        S3 -.-> S4["S4: Layanan Detail & Tabel Spesifikasi<br/>(/layanan/[slug] & /spesifikasi)"]
        S4 --> S5["S5: Portofolio Detail, Tentang, Kontak, 404<br/>(Rute Pendukung)"]
        S5 --> S6["S6: QA Final, A11y & Lighthouse<br/>(Kesiapan Deploy)"]
    end
```

### Rincian Sesi V1:
- **S0 (Fondasi & Shell Layout):** Setup `@tailwindcss/vite`, token lengkap di `src/styles/global.css` (termasuk `--spacing-touch: 44px` dan `--spacing-anchor: 96px`), `BaseLayout`, atom dasar (`Button`, `Badge`, `Chip`, `ImagePlaceholder`), dan shell navigasi V1 (`Topbar`, `Navbar` dengan anchor links, `StickyMobileBar`, `Footer`).
- **S1a (Hero Statis Tanpa Logic):** Markup dan visual hero desktop & mobile 360px sesuai Conoz extraction (layout 2 kolom, stat card solid 90%, visual form placeholder), diverifikasi via screenshot sebelum masuk logic.
- **S1b (Form WA, Trust Bar, Layanan):** Logika `buatPesanWA.ts` + unit test native, integrasi validasi form hero ke WhatsApp, Blok 4 (Trust Bar angka mono & sektor), dan Blok 5 (Layanan x3).
- **S2 (Pengaplikasian, Kalkulator, Alur Kerja):** Logika `estimasiRuang.ts` + unit test native, Blok 6 (Pengaplikasian x6), Blok 7 (Kalkulator reaktif client-side), dan Blok 8 (Alur Kerja 6 langkah).
- **S3 (Portofolio, Testimoni, FAQ, Closing CTA & QA Ringkas V1):** Blok 9 (Portofolio teaser), Blok 10 (Testimoni scroll-snap carousel accessible), Blok 11 (FAQ accordion native `<details>`), Blok 12 (Closing CTA + kontak), dan QA Ringkas V1 (Build sukses, bebas overflow 360px, status `noindex`).

### Rincian Sesi V2:
- **S4 (Halaman Layanan & Spesifikasi):** Rute `/layanan/[slug]` dan `/spesifikasi` dengan tabel spesifikasi responsif (kartu di 360px).
- **S5 (Halaman Portofolio, Tentang, Kontak, 404):** Rute `/portofolio`, `/tentang`, `/kontak` (form proyek + WA darurat), dan `/404`.
- **S6 (QA Penuh, Aksesibilitas & Deploy):** Audit Lighthouse, aksesibilitas screen reader, pengecekan 0 hex/px liar, dan kesiapan deploy.

---

## User Review & Persetujuan

File `docs/plan/STATUS.md` dan `docs/plan/S0-setup-foundations.md` dibuat berdasarkan Master Implementation Plan ini. File S1 s/d S6 tidak dibuat di sesi ini sesuai instruksi.
