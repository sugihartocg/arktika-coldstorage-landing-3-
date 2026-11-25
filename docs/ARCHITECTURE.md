# ARCHITECTURE - Arktika Cold Storage Landing

Stack: Astro v7+ (versi terbaru), static site. Tanpa backend.
Bahasa: Indonesia. Deploy: Cloudflare Pages via GitHub.

## Struktur
- `src/pages/index.astro` = satu-satunya halaman untuk v1 (beranda 13 blok)
- `src/layouts/` = BaseLayout
- `src/components/` = Atomic Design (atoms → molecules → organisms)
- `src/data/` = semua data JSON (layanan, kalkulator, portofolio, testimoni, faq, site, aplikasi, alurKerja)
- `src/lib/` = business logic terpisah dari UI
- `src/styles/global.css` = token Tailwind v4 (`@theme static`)
- `public/` = gambar dan aset statis

## Aturan
- Jangan pakai React / Vue / Svelte kecuali diminta. Pakai komponen Astro.
- Jangan bikin API route. Semua form mengarah ke WhatsApp (`wa.me`).
- Jangan fetch data dari luar saat build. Semua data lokal di `src/data/`.
- Komponen tidak boleh berisi logic bisnis panjang. Logic taruh di `src/lib/`.
- Tidak ada Content Collections (`src/content/`). Semua data pakai file JSON di `src/data/`.

## Detail per fitur
Lihat di docs/plan/mX-...md. File ini hanya peta, bukan detail.