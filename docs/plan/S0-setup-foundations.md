# S0: Fondasi, Desain Sistem & Shell Layout Implementation Plan

**Scope:** Fase V1 - Sesi 0  
**Tujuan:** Menyiapkan konfigurasi Tailwind CSS v4 via `@tailwindcss/vite`, menyusun token lengkap di `src/styles/global.css`, mengimplementasikan komponen atom dasar, serta membangun kerangka shell halaman (`Topbar`, `Navbar` dengan anchor navigasi V1, `StickyMobileBar`, `Footer`, dan `BaseLayout`).  
**Prasyarat Bacaan:**
- [AGENTS.md](../../AGENTS.md)
- [docs/PRD.md](../PRD.md)
- [docs/Design.md](../Design.md)
- [docs/ARCHITECTURE.md](../ARCHITECTURE.md)
- [docs/DECISIONS.md](../DECISIONS.md)

---

## Batasan & Aturan Khusus Sesi S0

1. **Credit / Token Efficiency:** Fokus hanya pada fondasi tooling, atoms, dan shell. Jangan menyentuh isi konten blok hero, kalkulator, atau blok lainnya di sesi ini.
2. **Kepatuhan Desain Sistem (Design.md):**
   - Gunakan alias semantik (`bg-primary`, `text-on-accent`, `bg-bg-subtle`, dll).
   - Teks di atas warna aksen oranye (`accent`: `#FF6B1A`) **WAJIB Navy** (`navy-900`: `#0A2540`). DILARANG teks putih di atas oranye.
   - Ring fokus tidak boleh oranye (gunakan `navy-500` di latar terang, putih di latar gelap).
   - Seluruh target sentuh tombol/link interaktif wajib menggunakan token `--spacing-touch` (44px).
   - Jarak anchor scroll navigasi wajib menggunakan token `--spacing-anchor` (96px).
3. **Aturan Overflow & Sticky Navbar:**
   - **DILARANG** menambahkan `overflow-x: hidden` pada `html` atau `body` karena akan merusak `position: sticky` pada Navbar dan Topbar.
   - Jika ada overflow di mobile 360px, selidiki dan perbaiki elemen penyebabnya. Gunakan `overflow-x: clip` pada container lokal bila mutlak diperlukan.
4. **Catatan Penting Astro v7:**
   - Semua tag HTML harus tertutup dengan benar.
   - Nesting HTML harus valid (dilarang menaruh `<div>` di dalam `<p>`).
   - Perhatikan whitespace antar elemen inline; jangan bergantung pada spasi otomatis kompiler.
5. **Navigasi V1:**
   - Navbar V1 menggunakan link anchor ke bagian dalam halaman: `#layanan`, `#kalkulator`, `#kontak`. Jangan membuat link ke halaman multi-page yang belum dibuat.
   - Topbar hanya muncul di desktop (disembunyikan di mobile `<768px` karena sudah diakomodasi oleh StickyMobileBar).
   - `StickyMobileBar` hanya muncul di mobile (`<768px`) dan memiliki padding aman `env(safe-area-inset-bottom)`.

---

## Rincian File yang Dibuat / Dimodifikasi

### File Konfigurasi & Styles
- `[MODIFY]` `package.json` - Tambahkan dependensi `@tailwindcss/vite` dan `tailwindcss` (Tailwind v4).
- `[MODIFY]` `astro.config.mjs` - Integrasikan plugin `@tailwindcss/vite`.
- `[NEW]` `src/styles/global.css` - Konfigurasi `@theme static`, reset warna Tailwind bawaan, definisi token, fluid typography, radius, shadow, `--spacing-touch: 44px`, dan `--spacing-anchor: 96px`.

### Komponen Atoms (`src/components/atoms/`)
- `[NEW]` `Button.astro` - Atom tombol dengan varian `primary`, `secondary`, `outline`, `on-dark`, `link`. Tinggi min sesuai `--spacing-touch`.
- `[NEW]` `Badge.astro` - Atom badge (`badge-accent`, `badge-dummy` "CONTOH").
- `[NEW]` `Chip.astro` - Atom chip informasi (`chip`, `chip-spec`).
- `[NEW]` `ImagePlaceholder.astro` - Placeholder gambar dengan gradasi ice, garis diagonal, rasio aspek terkunci, dan caption deskripsi slot foto.
- `[NEW]` `Icon.astro` - Komponen inline SVG bergaya Lucide (stroke 1.75).

### Komponen Shell Organisms & Layout (`src/components/organisms/` & `src/layouts/`)
- `[NEW]` `src/components/organisms/Topbar.astro` - Baris atas desktop: jam operasional, area layanan, chip Service Darurat, dan nomor WA Sales. Disembunyikan di mobile.
- `[NEW]` `src/components/organisms/Navbar.astro` - Navigasi utama sticky: logo Arktika, tautan anchor `#layanan`, `#kalkulator`, `#kontak`, tombol CTA "Konsultasi", dan mobile drawer accessible (Esc untuk menutup, aria-expanded).
- `[NEW]` `src/components/organisms/StickyMobileBar.astro` - Bar bawah mobile (<768px): tombol WA Sales (`primary`) dan Service Darurat (`secondary`).
- `[NEW]` `src/components/organisms/Footer.astro` - Footer 4 kolom dengan latar `navy-950`, hak cipta, dan penanda website studycase fiktif.
- `[NEW]` `src/layouts/BaseLayout.astro` - Kerangka dasar: `<html lang="id">`, metadata noindex, skip-link ke konten utama, pemuatan font Google (Plus Jakarta Sans & IBM Plex Mono) dengan `font-display: swap`, Topbar, Navbar, `<slot />`, Footer, dan StickyMobileBar.

### Halaman Beranda
- `[MODIFY]` `src/pages/index.astro` - Menggunakan `BaseLayout` dengan target anchor placeholder (`#layanan`, `#kalkulator`, `#kontak`) untuk memverifikasi scroll offset dan layout shell.

---

## Langkah-Langkah Pengerjaan

### Langkah 1: Setup Tooling Tailwind CSS v4
1. Pasang dependensi Tailwind CSS v4:
   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```
2. Modifikasi `astro.config.mjs`:
   ```javascript
   import { defineConfig } from 'astro/config';
   import tailwindcss from '@tailwindcss/vite';

   export default defineConfig({
     vite: {
       plugins: [tailwindcss()],
     },
   });
   ```

### Langkah 2: Setup `src/styles/global.css`
Tulis `@import "tailwindcss";` dan `@theme static` mencakup seluruh token dari `docs/DESIGN.md`:
- Reset `--color-*: initial;`
- Palet warna: `navy-*`, `ice-*`, `ink`, `slate-*`, `orange-*`, `success`, `danger`, `white`.
- Alias semantik: `primary`, `on-primary`, `accent` (`#FF6B1A`), `on-accent` (`#0A2540`), `bg`, `bg-subtle`, `text`, `text-muted`, `border`, `focus`.
- Token spacing khusus:
  ```css
  --spacing-touch: 44px;
  --spacing-anchor: 96px;
  ```
- Tipografi fluid: `clamp()` untuk `display`, `h2`, `h3`, `stat`.
- Utility scroll anchor:
  ```css
  .scroll-anchor {
    scroll-margin-top: var(--spacing-anchor);
  }
  ```

### Langkah 3: Bangun Komponen Atoms
1. **`Button.astro`**:
   - Props: `variant` ('primary' | 'secondary' | 'outline' | 'on-dark' | 'link'), `href` (opsional), `type` (opsional), `class` (opsional).
   - Pastikan teks di varian `primary` menggunakan class `text-on-accent` (Navy).
   - Target sentuh minimal tinggi `min-h-[var(--spacing-touch)]`.
2. **`Badge.astro`**:
   - Varian `accent` dan `dummy` (tampilan "CONTOH" abu-abu).
3. **`Chip.astro`**:
   - Varian teks sans (`chip`) dan mono (`chip-spec`).
4. **`ImagePlaceholder.astro`**:
   - Props: `aspect` ('16:9' | '4:3' | '4:5' | '16:10' | '1:1'), `alt`, `slotLabel`.
   - Menggunakan gradasi `ice-100` ke `ice-50` dan ikon inline.
5. **`Icon.astro`**:
   - Render SVG inline bersih dengan stroke 1.75.

### Langkah 4: Bangun Shell Navigasi & Layout
1. **`Topbar.astro`**:
   - Container `hidden md:block`, latar `bg-bg-dark` (`navy-950`), tinggi 44px.
   - Menampilkan chip Service Darurat oranye berteks navy dan nomor WA Sales.
2. **`Navbar.astro`**:
   - Container `sticky top-0 z-40 bg-bg border-b border-border`.
   - Tautan navigasi anchor:
     - `#layanan` (Layanan)
     - `#kalkulator` (Kalkulator)
     - `#kontak` (Kontak)
   - Tombol CTA "Konsultasi" (varian `secondary` navy).
   - Hamburger menu untuk mobile drawer yang accessible (`aria-expanded`, trap focus dasar, tombol close, Esc handler).
3. **`StickyMobileBar.astro`**:
   - Container `md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg border-t border-border px-4 py-2 flex gap-3`.
   - Tombol "WA Sales" (primary) dan "Service Darurat" (secondary).
4. **`Footer.astro`**:
   - Latar `bg-bg-dark`, 4 kolom ringkas, teks disclaimer studycase fiktif.
5. **`BaseLayout.astro`**:
   - Struktur dokumen HTML lengkap, font Plus Jakarta Sans & IBM Plex Mono via link Google Fonts dengan `font-display: swap`.
   - Skip link ke `#main-content`.
   - Padding bawah pada `<main id="main-content">` sebesar `pb-20 md:pb-0` agar konten terbawah tidak tertutup `StickyMobileBar`.

### Langkah 5: Pasang Kerangka di `src/pages/index.astro`
- Gunakan `BaseLayout` dengan dummy section ber-class `.scroll-anchor` untuk `#layanan`, `#kalkulator`, dan `#kontak` guna menguji navigasi anchor dan scroll margin.

---

## Gate & Kriteria Kelulusan S0

1. **Build Sukses:**
   ```bash
   npm run build
   ```
   Lolos tanpa error type check atau bundling Astro/Tailwind.
2. **Verifikasi Visual Desktop (1280px):**
   - Topbar muncul di atas navbar.
   - Navbar sticky berada di posisi atas saat di-scroll.
   - Tombol CTA navbar berwarna navy dengan teks putih (`secondary`).
   - StickyMobileBar **tidak muncul** di layar desktop.
3. **Verifikasi Visual Mobile (360px):**
   - Topbar tersembunyi.
   - StickyMobileBar muncul dan menempel di bawah dengan 2 tombol berdampingan.
   - Menu drawer mobile dapat dibuka dan ditutup.
   - **Bebas overflow horizontal**: Tidak ada scroll horizontal pada 360px.
   - Mengklik link anchor meluncur ke section tanpa judul tertutup oleh navbar sticky.
4. **Bukti Screenshot:**
   - Ambil screenshot tampilan 1280px dan 360px untuk membuktikan kerangka shell berhasil dibangun.
