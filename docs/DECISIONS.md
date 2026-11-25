# DECISIONS

- 2026-11-22: Pakai Astro, bukan Next.js. Alasan: landing statis, cepat, SEO gampang, tidak butuh server.
- 2026-11-22: Pakai Atomic Design. Alasan: biar komponen hero, card, pricing bisa dipakai ulang.
- 2026-11-22: Satu halaman dulu. Alasan: fokus konversi, jangan pecah ke banyak halaman sebelum hero terbukti bagus.
- 2026-11-23: Pembagian scope V1 dan V2. V1 = S0-S3 + QA ringkas (build lolos, 360px, noindex) dengan navbar anchor (#layanan, #kalkulator, #kontak). V2 = S4-S5 + QA penuh (S6). Alasan: rilis cepat, efisiensi credit Antigravity, dan memvalidasi beranda sebelum membangun rute multi-page.
