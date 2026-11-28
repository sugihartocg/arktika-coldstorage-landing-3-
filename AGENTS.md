# Project: Arktika Cold Storage Landing

Landing page statis untuk jasa cold storage Arktika. Bahasa konten: Indonesia.
Target: pemilik bisnis makanan, distributor, UMKM yang butuh sewa ruang dingin.

## Aturan Kerja
- Jangan coding dulu sebelum plan disetujui. 1 chat = 1 file plan.
- Selalu baca dulu: docs/plan/STATUS.md dan file plan yang sedang dikerjakan.
- Kalau butuh struktur teknis, baca docs/ARCHITECTURE.md. Kalau butuh alasan keputusan, baca docs/DECISIONS.md. Jangan baca semua file sekaligus.
- Ikuti Atomic Design: atoms -> molecules -> organisms -> templates -> pages.
- Jangan ubah token warna / tipografi di luar docs/Design.md.
- Jangan tambah dependency baru tanpa konfirmasi.
- Setelah coding, jalankan gate: `npm run build` harus lolos. Setiap perubahan UI harus dibuktikan dengan screenshot.
- Saat berpindah plan/sesi (plan 1 → plan lainnya): update `docs/plan/STATUS.md`, pastikan file plan tujuan disetujui, lalu commit & push ke GitHub sebelum coding baru.
- Sebelum audit (hallmark / skill lain): commit & push ke GitHub terlebih dahulu agar audit berjalan pada versi terbaru.

## Struktur
- `src/pages/` untuk halaman
- `src/layouts/` untuk kerangka
- `src/components/atoms/`, `molecules/`, `organisms/` untuk komponen
- `src/content/` untuk data teks
- `src/lib/` untuk logic
- `public/` untuk gambar

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
