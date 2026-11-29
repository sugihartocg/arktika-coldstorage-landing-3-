---
project: Arktika Cold Storage
status: draft-v3
tags:
  - vibecoding
  - design-system
  - tokens
  - studycase
type: design
updated: 2026-11-28
---
# design.md - Arktika Cold Storage

> Dokumen desain utama. Satu-satunya sumber untuk macrostructure, warna, tipografi, radius, spacing, komponen, dan larangan. Menggantikan draft-v2.
> **Dasar keputusan:** [[Reference - Conoz UI Extraction]], [[Reference - InverCold UI Extraction]], preferensi pribadi Sugiharto, [[PRD - Arktika Cold Storage]] (Anchor sudah usang dan tidak dipakai), [[Company Profile - Arktika Solusi Pendingin]]. Alasan tiap pilihan ada di **bagian 7 (Decision Log)**. Urutan section dan CTA per halaman: [[SITEMAP]].
> **Catatan referensi:** EverGreen dan RooFix pernah disebut di catatan lama, tetapi **tidak ada berkas ekstraksinya di vault**. Keduanya tidak dipakai sebagai dasar keputusan mana pun di dokumen ini. Kalau mau dipakai, ekstrak dulu.
> **Verifikasi:** pencarian skill ui-ux-pro-max dijalankan sungguhan (design-system, typography, landing, stack Astro, google-fonts). Seluruh rasio kontras dihitung ulang dengan rumus WCAG. Font **belum dirender**, lihat uji wajib di 3.4.
> Fitur dan scope: [[PRD - Arktika Cold Storage]]. Data dummy disusun Antigravity di `src/data/`.

## 0. Prinsip Desain (pemutus untuk hal yang tidak tertulis)

| # | Prinsip | Artinya dalam praktik |
|---|---|---|
| 1 | **Bukti sebelum kesan** | Setiap klaim didampingi angka, satuan, foto, atau data teknis. Tidak ada blok dekoratif |
| 2 | **Satu blok, satu tujuan** | Pengunjung bisa menjawab "blok ini untuk apa" dalam 3 detik |
| 3 | **Pindai, jangan baca** | Tabel, angka mono, chip, daftar pendek. Paragraf maksimal 3 baris |
| 4 | **CTA selalu terjangkau** | Konsultasi/WA terlihat tanpa scroll di setiap layar. Sticky di mobile |
| 5 | **Dingin dan tenang, aksen tegas** | Biru-putih dominan, oranye hanya untuk aksi |
| 6 | **Sederhana dulu** | Ragu antara efek dan kejelasan: pilih kejelasan |

---

## 1. Macrostructure

### 1.1 Pola utama (satu-satunya yang dipakai): "Hero-Form Split → Bukti → Penutup"

| Aturan | Isi |
|---|---|
| Hero | **Dua kolom**: teks rata kiri (55%) + **kartu form** (40%) di atas foto dengan overlay navy. Form ada di hero, bukan di bawahnya |
| Bukti | `proof-bar` langsung di bawah hero. Bukti tampil sebelum penjelasan layanan |
| Urutan | Janji + form → Bukti angka → Apa yang dijual → Dipakai di mana → Hitung → Proses → Bukti kerja → Testimoni → Keraguan (FAQ) → Penutup |
| Titik konversi | **Dua**: form hero dan penutup. Ditambah StickyMobileBar di mobile. Tidak ada titik ketiga di tengah halaman. **Kalkulator adalah alat bantu**, bukan titik konversi (tombolnya `secondary`) |
| Kepala section | Selalu: `eyebrow` → H2 → lead maksimal 2 baris. **Rata kiri** |
| Ritme latar | Selang-seling: `bg` → `bg-subtle` → `bg` → `bg-dark` → `bg`. Dua blok bertetangga tidak boleh berlatar sama |
| Penutup | Ajakan kiri + `contact-card` kanan di `bg-dark`, lalu footer |

Urutan blok dan layout per blok: bagian 8.

### 1.2 Pola yang dilarang: "Hero Poster Tengah"

Hero **rata tengah, berbingkai foto, tanpa form, dengan dua tombol berdampingan**, lalu strip logo (pola InverCold). Juga semua section **rata tengah**.

| Kenapa dilarang | |
|---|---|
| Konversi | Pengunjung harus klik satu kali lagi sebelum bisa menghubungi. Preferensi: "flow langsung ke contact" |
| Keterbacaan | Teks tengah banyak baris sulit dipindai. Kepala section rata kiri lebih cepat dibaca |
| Risiko slop | Dua tombol berdampingan di hero cenderung berlabel kembar atau berfungsi sama |

Hero tidak boleh berisi lebih dari satu tombol `primary` (yaitu submit form).

---

## 2. Token Warna

### 2.1 Aturan keras

| # | Aturan |
|---|---|
| 1 | **Semua warna dipanggil lewat `var(--token)` atau kelas utilitas dari token.** |
| 2 | **Dilarang hex inline** (`#0A2540`, `#fff`) di komponen, halaman, layout, atau atribut `style`. |
| 3 | **Dilarang `rgb()`, `rgba()`, `hsl()`, `hsla()` inline.** Transparansi dibuat sebagai token (2.3), bukan ditulis di tempat. |
| 4 | **Dilarang arbitrary value Tailwind** untuk warna (`bg-[#...]`, `text-[rgb(...)]`) **dan pengubah opasitas** (`bg-navy-900/50`, `border-white/40`). Pakai token alpha. |
| 5 | **Komponen hanya memakai alias semantik** (2.4). Skala mentah (`navy-900`, `orange-500`) hanya boleh muncul di definisi alias. |
| 6 | Satu-satunya tempat hex dan fungsi warna boleh ditulis: blok `@theme static` di `src/styles/global.css`. Tidak ada pengecualian. |
| 7 | Ikon SVG memakai `currentColor`. Tidak ada `fill="#..."` di SVG. |

Cara cek otomatis: 13.

### 2.2 Layer 1: skala mentah (hanya dipakai oleh alias)

| Token | Hex | Peran |
|---|---|---|
| `navy-950` | `#06182E` | Latar gelap terdalam: hero, footer, alur kerja, topbar |
| `navy-900` | `#0A2540` | Biru utama gelap |
| `navy-800` | `#0F3A66` | Hover navy |
| `navy-700` | `#14508F` | Biru aksi: link, ikon, outline |
| `navy-500` | `#2F7FC8` | Garis, fokus, ikon besar, **kata kunci H2** (teks besar saja) |
| `ice-100` | `#E8F1FA` | Wadah ikon, chip, tint |
| `ice-50` | `#F4F8FC` | Latar section selang-seling |
| `white` | `#FFFFFF` | Latar utama, kartu |
| `ink` | `#0B1220` | Teks utama |
| `slate-600` | `#475569` | Teks body |
| `slate-300` | `#CBD5E1` | Border, body di latar gelap |
| `orange-500` | `#FF6B1A` | **Aksen** |
| `orange-600` | `#F05A0A` | Hover aksen |
| `orange-700` | `#B23F00` | Teks aksen di latar terang |
| `orange-100` | `#FFE9DC` | Tint badge aksen |
| `success` | `#17794A` | Sukses |
| `danger` | `#B42318` | Error |

### 2.3 Layer 2: token transparansi (pengganti rgba inline)

| Token | Definisi | Dipakai untuk |
|---|---|---|
| `scrim` | navy-950 90% | Overlay hero sisi teks, `stat-card` di atas foto |
| `scrim-soft` | navy-900 55% | Ujung gradasi hero sisi form |
| `border-on-dark` | white 12% | Garis di latar gelap |
| `border-on-dark-strong` | white 40% | Border tombol `on-dark` |
| `hover-on-dark` | white 10% | Hover tombol `on-dark`, hover baris footer |
| `focus-ring` | navy-500 25% | Halo fokus input |
| `bg-dummy` | slate-300 40% di atas putih | Badge CONTOH |
| `shadow-soft` | navy-900 6% | Lapisan bayangan tipis |
| `shadow` | navy-900 8% | Bayangan kartu |
| `shadow-raised` | navy-900 16% | Bayangan kartu terangkat |

Dibuat dengan `color-mix(in srgb, var(--color-...) N%, transparent)` di dalam `@theme static`.

### 2.4 Layer 3: alias semantik (yang dipanggil komponen)

| Alias | Menunjuk ke | Dipakai untuk |
|---|---|---|
| `primary` / `on-primary` / `primary-hover` | navy-900 / white / navy-800 | Tombol secondary, heading |
| `accent` / `on-accent` / `accent-hover` | orange-500 / **navy-900** / orange-600 | Tombol primary, chip darurat |
| `accent-text` | orange-700 | Teks aksen di latar terang |
| `accent-on-dark` | orange-500 | Eyebrow dan titik nomor di latar gelap |
| `bg` / `bg-subtle` / `bg-tint` | white / ice-50 / ice-100 | Latar terang |
| `bg-dark` / `bg-dark-raised` | navy-950 / navy-900 | Latar gelap, kartu di atas latar gelap |
| `text` / `text-muted` | ink / slate-600 | Teks di latar terang |
| `text-key` | navy-500 | **Kata kunci H2 saja** (lihat 3.3) |
| `text-on-dark` / `text-muted-on-dark` | white / slate-300 | Teks di latar gelap |
| `link` | navy-700 | Tautan, ikon aksi |
| `border` | slate-300 | Garis dan pemisah |
| `focus` / `focus-on-dark` | navy-500 / white | Cincin fokus |
| `success` / `danger` | success / danger | Status |

### 2.5 Kontras terverifikasi (dihitung ulang)

| Pasangan | Rasio | Boleh untuk |
|---|---|---|
| `text` di `bg` | 18,72 | Semua teks |
| `text-muted` di `bg` / `bg-subtle` / `bg-tint` | 7,58 / 7,10 / 6,64 | Body |
| `on-primary` di `primary` / `link` / `bg-dark` | 15,54 / 8,16 / 17,83 | Semua teks |
| `text-muted-on-dark` di `bg-dark` | 12,01 | Body di latar gelap |
| **`on-accent` di `accent`** | **5,45** | Label tombol primary |
| `on-accent` di `accent-hover` | 4,57 | Label saat hover |
| `accent-on-dark` di `bg-dark` | 6,26 | Eyebrow dan titik nomor |
| `accent-text` di `bg` / `bg-subtle` | 5,83 / 5,46 | Eyebrow, link aksen |
| `link` di `bg` / `bg-subtle` / `bg-tint` | 8,16 / 7,65 / 7,15 | Link, eyebrow |
| `text-key` (navy-500) di `bg` / `bg-subtle` / `bg-tint` | 4,21 / 3,94 / 3,69 | **Hanya H2 ≥ 28px tebal** (batas teks besar 3:1). Bukan paragraf, bukan teks kecil |
| `success` / `danger` di `bg` | 5,43 / 6,57 | Pesan status |
| `focus` di `bg` / `bg-subtle` / `bg-tint` | 4,21 / 3,94 / 3,69 | Indikator fokus (3:1) |
| `scrim` 90% (kasus terburuk foto putih): putih / slate-300 / oranye | 13,58 / 9,15 / 4,77 | `stat-card` di atas foto |

**Dilarang:** teks `white` di atas `accent` (2,85). Teks `accent` di atas `bg` (2,85). `text-key` untuk teks kecil atau paragraf. Fokus berwarna oranye.

### 2.6 Anggaran oranye

Netral (putih, ice, navy gelap) sekitar 90%, biru aksi 7%, oranye maksimal 3%. **Maksimal 3 elemen oranye di layar pertama desktop** (chip Service Darurat, eyebrow hero, tombol submit form). Angka statistik berwarna putih/ink, bukan oranye.

### 2.7 Snippet token (Tailwind v4, `src/styles/global.css`)

```css
@import "tailwindcss";

@theme static {
  /* Reset palet, radius, font bawaan agar hanya token di bawah yang ada */
  --color-*: initial;
  --radius-*: initial;
  --font-*: initial;

  /* ===== LAYER 1: skala mentah (satu-satunya tempat hex) ===== */
  --color-navy-950: #06182E;
  --color-navy-900: #0A2540;
  --color-navy-800: #0F3A66;
  --color-navy-700: #14508F;
  --color-navy-500: #2F7FC8;
  --color-ice-100: #E8F1FA;
  --color-ice-50: #F4F8FC;
  --color-white: #FFFFFF;
  --color-ink: #0B1220;
  --color-slate-600: #475569;
  --color-slate-300: #CBD5E1;
  --color-orange-500: #FF6B1A;
  --color-orange-600: #F05A0A;
  --color-orange-700: #B23F00;
  --color-orange-100: #FFE9DC;
  --color-success: #17794A;
  --color-danger: #B42318;

  /* ===== LAYER 2: transparansi ===== */
  --color-scrim: color-mix(in srgb, var(--color-navy-950) 90%, transparent);
  --color-scrim-soft: color-mix(in srgb, var(--color-navy-900) 55%, transparent);
  --color-border-on-dark: color-mix(in srgb, var(--color-white) 12%, transparent);
  --color-border-on-dark-strong: color-mix(in srgb, var(--color-white) 40%, transparent);
  --color-hover-on-dark: color-mix(in srgb, var(--color-white) 10%, transparent);
  --color-focus-ring: color-mix(in srgb, var(--color-navy-500) 25%, transparent);
  --color-bg-dummy: color-mix(in srgb, var(--color-slate-300) 40%, var(--color-white));
  --color-shadow-soft: color-mix(in srgb, var(--color-navy-900) 6%, transparent);
  --color-shadow: color-mix(in srgb, var(--color-navy-900) 8%, transparent);
  --color-shadow-raised: color-mix(in srgb, var(--color-navy-900) 16%, transparent);

  /* ===== LAYER 3: alias semantik (dipanggil komponen) ===== */
  --color-primary: var(--color-navy-900);
  --color-on-primary: var(--color-white);
  --color-primary-hover: var(--color-navy-800);
  --color-accent: var(--color-orange-500);
  --color-on-accent: var(--color-navy-900);
  --color-accent-hover: var(--color-orange-600);
  --color-accent-text: var(--color-orange-700);
  --color-accent-on-dark: var(--color-orange-500);
  --color-bg: var(--color-white);
  --color-bg-subtle: var(--color-ice-50);
  --color-bg-tint: var(--color-ice-100);
  --color-bg-dark: var(--color-navy-950);
  --color-bg-dark-raised: var(--color-navy-900);
  --color-text: var(--color-ink);
  --color-text-muted: var(--color-slate-600);
  --color-text-key: var(--color-navy-500);
  --color-text-on-dark: var(--color-white);
  --color-text-muted-on-dark: var(--color-slate-300);
  --color-link: var(--color-navy-700);
  --color-border: var(--color-slate-300);
  --color-focus: var(--color-navy-500);
  --color-focus-on-dark: var(--color-white);

  /* Font: lihat bagian 3 */
  --font-display: "Archivo", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  /* Tipografi fluid, layar 360px sampai 1024px */
  --text-display: clamp(2.25rem, 1.575rem + 3.012vw, 3.5rem);
  --text-display--line-height: 1.14;
  --text-h2: clamp(1.75rem, 1.343rem + 1.807vw, 2.5rem);
  --text-h2--line-height: 1.2;
  --text-h3: clamp(1.25rem, 1.114rem + 0.602vw, 1.5rem);
  --text-h3--line-height: 1.33;
  --text-stat: clamp(2.25rem, 1.843rem + 1.807vw, 3rem);
  --text-stat--line-height: 1.17;

  /* Radius: satu sistem, tiga token (lihat bagian 4) */
  --radius-control: 10px;
  --radius-surface: 16px;
  --radius-pill: 9999px;

  /* Ukuran komponen (bukan skala spasi) */
  --spacing-control: 48px;
  --spacing-control-sm: 44px;
  --spacing-chip: 28px;
  --spacing-icon: 40px;
  --spacing-anchor: 96px;

  /* Bayangan memakai token warna, bukan rgba */
  --shadow-card: 0 1px 2px var(--color-shadow-soft), 0 8px 24px var(--color-shadow);
  --shadow-raised: 0 16px 40px var(--color-shadow-raised);
}
```

---

## 3. Tipografi

### 3.1 Pairing (satu, berkarakter)

| Peran | Font | Bobot | Kenapa |
|---|---|---|---|
| **Display** (H1-H4, eyebrow, tombol, angka judul) | **Archivo** | 600 / 700 / 800 | Grotesk bersudut tegas dengan nada papan penanda dan label peralatan. Terasa teknis dan padat, bukan ramah-bulat. Variable (wght 100-900) |
| **Body** (paragraf, nav, caption, label form) | **IBM Plex Sans** | 400 / 500 / 600 | Berasal dari konteks engineering, terbaca di ukuran kecil, netral sehingga display yang berkarakter. Variable (wght 100-700) |
| **Data** (angka statistik, suhu, ton, m³) | **IBM Plex Mono** | 500 / 600 | Satu keluarga dengan body. Angka dan satuan terlihat seperti pembacaan alat ukur |

Dua keluarga (Archivo dan IBM Plex), tiga peran. Keberadaan ketiga font di Google Fonts dan sumbu variabelnya sudah dicek di data skill.

### 3.2 Skala

| Token | Font | Desktop (≥1024) | Mobile | Bobot | Tracking | Pakai untuk |
|---|---|---|---|---|---|---|
| `display` | Archivo | 56/64 | 36/42 | 800 | -0.02em | H1 hero (satu per halaman) |
| `h2` | Archivo | 40/48 | 28/34 | 700 | -0.015em | Judul section |
| `h3` | Archivo | 24/32 | 20/28 | 700 | -0.01em | Judul kartu |
| `h4` | Archivo | 18/26 | 17/24 | 600 | 0 | Sub-judul |
| `body-lg` | IBM Plex Sans | 18/30 | 17/28 | 400 | 0 | Sub-headline, lead |
| `body` | IBM Plex Sans | 16/26 | 16/26 | 400 | 0 | Paragraf |
| `small` | IBM Plex Sans | 14/22 | 14/22 | 500 | 0 | Meta, nav link, label form |
| `caption` | IBM Plex Sans | 12/18 | 12/18 | 500 | 0.01em | Catatan non-esensial |
| `eyebrow` | Archivo | 12/16 | 12/16 | 700 | 0.08em UPPERCASE | Label di atas H2 |
| `button` | Archivo | 15/20 | 15/20 | 700 | 0 | Label tombol |
| `stat` | IBM Plex Mono | 48/56 | 36/40 | 600 | -0.01em | Angka statistik |
| `spec` | IBM Plex Mono | 15/22 | 14/22 | 500 | 0 | Nilai spesifikasi |

### 3.3 Aturan

| # | Aturan |
|---|---|
| 1 | Maksimal 2 bobot berbeda dalam satu kartu. Lebar paragraf maksimal 65 karakter |
| 2 | **Heading dua warna** (dari InverCold): di H2 pada latar terang, **1 sampai 3 kata kunci** memakai `text-key`, sisanya `text`. Contoh: "Layanan **Cold Room** untuk industri". Tidak di H1, tidak di latar gelap, tidak di H3 |
| 3 | Heading tidak pernah oranye |
| 4 | Angka dan satuan selalu `stat`/`spec`, satuan memakai simbol (°C, m³, kg) |
| 5 | Format Indonesia: titik untuk ribuan, koma untuk desimal (1.250 m³, 2,5 ton) lewat `Intl.NumberFormat('id-ID')`. Minus memakai "−" (U+2212) |
| 6 | `caption` hanya untuk info non-esensial. Disclaimer dan pesan error minimal `small` |
| 7 | `display`, `h2`, `h3`, `stat` fluid (`clamp()` di 2.7). Ukuran lain tetap |
| 8 | Dilarang menambah font ketiga. Dilarang `font-family` inline |

### 3.4 Muat font dan uji wajib

Self-host lewat fontsource (variable untuk Archivo dan IBM Plex Sans, statis 500 dan 600 untuk IBM Plex Mono), `font-display: swap`, hanya subset latin. Ini satu-satunya dependency tambahan yang disetujui di dokumen ini (alasan: performa, tanpa permintaan ke CDN pihak ketiga, CLS terkendali).

**Uji sebelum dikunci (belum dilakukan):** render H1 "Kontraktor Cold Room Medan", satu `stat` "−20 °C", dan satu paragraf `body` di 360px dan 1440px. Bandingkan dengan Plus Jakarta Sans. **Fallback bila Archivo ditolak saat uji:** kembali ke Plus Jakarta Sans untuk display dan body, IBM Plex Mono tetap untuk data. Semua tabel di atas tetap berlaku, hanya nilai `--font-display` dan `--font-sans` yang berganti.

---

## 4. Radius dan Spacing

### 4.1 Radius (satu sistem, tiga token)

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `control` | 10px | Tombol, input, select, textarea, wadah ikon, tab, kartu kecil di dalam kartu |
| `surface` | 16px | Kartu, kartu form hero, foto, tabel spesifikasi, accordion yang dibungkus |
| `pill` | 9999px | **Hanya** chip, badge, avatar inisial, titik nomor alur kerja |

| # | Aturan |
|---|---|
| 1 | Tidak ada nilai radius lain. Dilarang `rounded-[..]`, `rounded-xl`, `rounded-3xl`, atau angka bebas |
| 2 | **Tombol tidak pernah pill.** Pill hanya untuk elemen kecil non-aksi |
| 3 | Elemen di dalam `surface` memakai `control` atau lebih kecil. Tidak ada elemen di dalam kartu yang radiusnya lebih besar dari kartunya |
| 4 | Tidak ada sudut "notch" atau sudut terbalik |

### 4.2 Skala spacing (satu skala, basis 4px)

| Token (Tailwind) | px | Pakai untuk |
|---|---|---|
| `1` | 4 | Jarak ikon-teks rapat |
| `2` | 8 | Jarak antar target sentuh, antar chip |
| `3` | 12 | Eyebrow → H2, label → field di grup rapat |
| `4` | 16 | Jarak antar field, H2 → lead, gap grid mobile |
| `6` | 24 | Padding kartu desktop, gap grid desktop |
| `8` | 32 | Jarak antar grup dalam blok |
| `12` | 48 | Kepala section → konten, padding sisi desktop |
| `16` | 64 | Padding vertikal section mobile |
| `24` | 96 | Padding vertikal section ≥1024, `scroll-margin-top` |

**Hanya sembilan angka ini** (1, 2, 3, 4, 6, 8, 12, 16, 24) untuk padding, margin, dan gap. Dilarang `p-[13px]`, `mt-5`, `gap-7`, dan angka di luar skala. Tinggi komponen memakai token ukuran (`h-control` 48, `h-control-sm` 44, `h-chip` 28, ikon 40), bukan skala spasi.

### 4.3 Peran spacing

| Peran | Mobile | Desktop |
|---|---|---|
| Padding vertikal section | 64 | 96 (**lega**, titik temu Conoz 80-100 dan InverCold 96-120) |
| Container | max 1200, sisi 16 | sisi 32 (tablet), 48 (desktop) |
| Eyebrow → H2 → lead | 12 → 16 | 12 → 16 |
| Kepala section → konten | 48 | 48 |
| Gap grid kartu | 16 | 24 |
| Padding dalam kartu | 16 | 24 |
| Gap antar field form | 16 | 16 |

Breakpoint: `sm 640` · `md 768` · `lg 1024` · `xl 1280`. **Mobile-first, uji wajib di 360px.**

---

## 5. Komponen

Semua warna lewat alias (bagian 2.4), semua radius lewat 4.1, semua jarak lewat 4.2.

### 5.1 Button

| Varian | Fill | Teks | Border | Dipakai |
|---|---|---|---|---|
| `primary` | `accent` | `on-accent` | none | **Satu per area**: submit form hero (dan form `/kontak`), CTA penutup |
| `secondary` | `primary` | `on-primary` | none | Aksi kedua: Lihat Portofolio, Unduh, **kirim hasil kalkulator ke WhatsApp** |
| `outline` | transparan | `primary` | 1.5px `primary` | Aksi tersier di latar terang |
| `on-dark` | transparan | `text-on-dark` | 1.5px `border-on-dark-strong` | Aksi sekunder di latar gelap |
| `link` | none | `link` | none | "Lihat selengkapnya →" |

| Properti | Nilai |
|---|---|
| Bentuk | Radius `control`, **bukan pill** |
| Ukuran | Tinggi 48 (`h-control`), 44 di navbar (`h-control-sm`). Tidak ada tombol di bawah 44. Padding horizontal 24. Jarak antar target sentuh ≥ 8 |
| Label | Font `button`. Kata kerja Bahasa Indonesia ("Konsultasi via WhatsApp", "Hitung Estimasi Ruang"). **Dua tombol dalam satu layar tidak boleh berlabel sama** |
| Ikon | `arrow-right` (Lucide, 18px) pada aksi yang berpindah. Tombol berikon saja wajib `aria-label` |

State: lihat 5.12.

### 5.2 Form

| Elemen | Spesifikasi |
|---|---|
| Label | Di atas field, `small` 600, `text`. **Selalu terlihat.** Wajib: `*` + teks "wajib" untuk pembaca layar |
| Input/select | Tinggi 48, radius `control`, border 1px `border`, fill `bg`, teks `body` `text` |
| Placeholder | Hanya contoh format (mis. "0812 3456 7890"), `text-muted`. Bukan pengganti label |
| Jarak | Antar field 16, label ke field 4 |
| Submit | `primary` lebar penuh, "Konsultasi via WhatsApp" + ikon |
| Catatan bawah | `caption`: "Mengirim akan membuka WhatsApp dengan pesan terisi." + estimasi balas (dummy). **Tanpa checkbox persetujuan** |
| Atribut | `autocomplete` (name, organization, tel), `inputmode="tel"`. Nomor 08…, +62…, 62… diterima. **Tanpa pemilih kode negara** |
| Validasi | Saat blur dan saat submit. Setelah error muncul, validasi ulang tiap ketikan sampai valid |
| Saat submit | Fokus ke field error pertama. Bila lolos: tombol "Membuka WhatsApp…" (disabled ±1,5 detik), lalu tautan cadangan "WhatsApp tidak terbuka? Klik di sini" ke `wa.me` yang sama |
| Status | Di area `aria-live="polite"`, dihubungkan lewat `aria-describedby` |

Field form hero (4): Nama*, Perusahaan, No. WhatsApp*, Jenis ruang (Chiller, Cold Storage, Blast Freezer, Belum tahu).

### 5.3 Kartu

Dasar semua kartu: fill `bg` (atau `bg-dark-raised` di latar gelap), radius `surface`, padding 24 (16 mobile), `shadow-card`, tanpa border.

| Kartu | Isi | Catatan |
|---|---|---|
| `service-card` | Foto 4:5, ikon dalam wadah `bg-tint`, `h3`, 2 baris deskripsi, `link` | 3 buah, seluruh kartu bisa diklik. **Hirarki lewat urutan**, bukan kartu yang diberi warna solid |
| `application-card` | Foto 4:3, sektor `h4`, chip suhu mono, 2 baris "cara dipakai", chip jenis ruang | 6 buah |
| `project-card` | Foto 16:10, nama, lokasi, chip spesifikasi (m³, °C, durasi) | 3 di beranda |
| `testimonial-card` | Kutipan ≤4 baris, hasil terukur mono, inisial bulat, nama, jabatan, perusahaan fiktif, chip sektor, `badge-dummy` | Detail 5.4 |
| `stat-card` | Angka `stat`, label `small` | Di hero: `scrim` solid tanpa blur, angka `text-on-dark`. Di blok terang: `bg-subtle`, angka `text` |
| `step-card` | Nomor mono, `h4`, 1 baris deskripsi, chip durasi, "Anda menerima: ..." | `bg-dark-raised` di atas `bg-dark` |
| `contact-card` | Baris ikon+label+detail: WA Sales, WA Service, Alamat, Jam | Kontak dan CTA penutup |

Dilarang pada kartu: kartu "aktif" berwarna solid, badge melayang di atas foto, blok warna offset di belakang foto.

### 5.4 Proof bar (bukti angka)

| Elemen | Spesifikasi |
|---|---|
| Posisi | Langsung di bawah hero, latar `bg` |
| Isi utama | **4 angka** sebaris: tahun beroperasi, jumlah ruang terpasang, jumlah teknisi, target respon service (jam). Setiap angka `stat` mono **dengan satuan** (`spec`), label `small` `text-muted`. Dipisah garis vertikal 1px `border` |
| Mobile | Grid 2x2, tanpa garis vertikal |
| Strip sektor | 6 wordmark teks placeholder fiktif, grayscale, tinggi 40, label "Contoh klien" di atasnya. **Statis, bukan carousel**, di mobile dibungkus 3 kolom x 2 baris (tanpa scroll horizontal) |
| Dummy | Semua angka dan wordmark ber-`badge-dummy` "CONTOH" dan flag `isDummy` sampai data asli ada |

Aturan relevansi: setiap angka harus menjawab "kenapa saya percaya vendor cold room ini" (kapasitas, tahun, kecepatan). Angka yang tidak menjawab itu dibuang.

Testimoni di beranda: satu baris scroll-snap 6 kartu (3 tampil desktop, 1,2 mobile), `role="region"` + `aria-label="Testimoni klien"` + `tabindex="0"`, tombol panah ber-`aria-label`, `overscroll-behavior-x: contain`, **tanpa auto-play**. Anatomi: kutipan → hasil terukur mono ("−20 °C stabil", "Instalasi 21 hari") → identitas → chip sektor. Minimal 4 sektor berbeda dalam 6 kartu.

### 5.5 FAQ

| Elemen | Spesifikasi |
|---|---|
| Struktur | `<details>` + `<summary>`, atribut `name="faq"` agar **satu terbuka pada satu waktu**, tanpa JS |
| Tampilan | Baris dipisah garis 1px `border`, tanpa kartu per baris. Bungkus daftar boleh `surface` bila di latar `bg-subtle` |
| Baris | `summary` tinggi min 56, padding vertikal 16, pertanyaan `h4`, ikon "+" dalam lingkaran 28 (`pill`) di kanan |
| Tertutup | Lingkaran `bg-tint`, ikon `primary` |
| Terbuka | Lingkaran `primary`, ikon `on-primary` berputar 45° (menjadi ×). Jawaban `body` `text-muted` di bawah, maksimal 3 baris, **memuat angka atau satuan bila relevan** |
| Layout | Desktop: 2 kolom (judul kiri, daftar kanan). Mobile: 1 kolom |
| Isi | 6 pertanyaan nyata yang muncul dari keberatan pembeli (durasi instalasi, suhu yang dicapai, garansi dan service berkala, jangkauan survey, estimasi biaya, material panel). Tidak ada pertanyaan ganda atau definisi generik |

### 5.6 Footer

| Elemen | Spesifikasi |
|---|---|
| Latar | `bg-dark`, teks `text-muted-on-dark`, heading kolom `text-on-dark` |
| Kolom | 4 di desktop (brand + ringkasan, layanan, perusahaan, kontak), bertumpuk di mobile |
| Kolom kontak | WA Sales, WA Service, alamat, jam. Nomor sebagai tautan `tel:`/`wa.me`, target ≥ 44 |
| Baris bawah | Garis atas 1px `border-on-dark`. Hak cipta kiri, catatan "Website studycase. Seluruh data fiktif." kanan |
| Tautan | Default `text-muted-on-dark`, hover `text-on-dark` + garis bawah |
| Ikon sosial | **Hanya bila akun benar-benar ada.** Tanpa ikon placeholder |

### 5.7 Navigasi

| Komponen | Spesifikasi |
|---|---|
| `Topbar` | Tinggi 44, `bg-dark`. Kiri: jam kerja + area layanan (`small`, `text-muted-on-dark`). Kanan: **"Service Darurat" + nomor** (chip aksen 28, teks `on-accent`) dan WA Sales. Mobile: disembunyikan (ada di StickyMobileBar) |
| `Navbar` | Tinggi 72, `bg`, border bawah 1px `border`, sticky. Logo kiri, 5 link tengah (Beranda, Layanan, Spesifikasi, Portofolio, Tentang), `secondary` kecil "Konsultasi" kanan. Link aktif: `primary` + garis bawah 2px `focus` + `aria-current="page"`. Mobile: ikon menu ber-`aria-label` dan `aria-expanded`, panel penuh, Esc menutup, fokus terkunci, scroll halaman dikunci. **Navigasi:** semua tautan memakai **rute final** (situs multi-halaman, mengikuti PRD 5.1). Tautan ke blok beranda dari halaman lain ditulis `/#layanan`, `/#kalkulator`, `/#kontak`. Rute yang belum dibangun boleh 404 sampai sesinya selesai, dilarang diganti anchor sementara. CTA "Konsultasi": di beranda scroll ke `#form-hero`, di halaman lain menuju `/kontak`. |
| `StickyMobileBar` | Hanya <768. Tinggi 64 + `env(safe-area-inset-bottom)`, `bg`, bayangan atas. Dua tombol sama lebar: `primary` "WA Sales", `secondary` "Service Darurat". Konten diberi padding bawah 72 (pengecualian terdokumentasi dari skala 4.2) |

### 5.8 Chip, badge, ikon, tabel

| Komponen | Spesifikasi |
|---|---|
| `chip` | Tinggi 28, padding 12, `pill`, fill `bg-tint`, teks `link` `small` 600 |
| `chip-spec` | Sama, teks `spec` mono |
| `badge-accent` | Fill orange-100 lewat alias, teks `accent-text`, `caption` 700 UPPERCASE |
| `badge-dummy` | Fill `bg-dummy`, teks `text-muted`, "CONTOH". Wajib pada testimoni, angka, wordmark dummy |
| Ikon | Lucide inline SVG, stroke 1.75, ukuran 20 atau 24, `currentColor`. Wadah 40 radius `control` fill `bg-tint` warna `link`. Dilarang emoji sebagai ikon, ikon oranye di latar terang |
| Tabel spesifikasi | Header baris `bg-tint` teks `primary` `small` 700; zebra `bg`/`bg-subtle`; kolom pertama label `small` 600; sel nilai `spec` mono dengan satuan; garis horizontal 1px `border`. Mobile berubah jadi daftar kartu per baris, bukan scroll horizontal. Tiga kolom: Chiller, Cold Storage, Blast Freezer |

### 5.9 ImagePlaceholder (wajib sampai foto asli ada)

Fill gradasi `bg-tint` ke `bg-subtle`, garis diagonal halus, ikon `image` warna `focus`, `caption` "FOTO: [deskripsi slot]" dan rasio. Dipakai bersama `alt` final. Mengganti ke foto asli cukup mengganti komponen ke `<Image>`. **Antigravity tidak boleh men-generate foto.**

### 5.10 Motion

| Elemen | Perilaku | Durasi | Easing |
|---|---|---|---|
| Tombol hover | Warna lebih gelap, panah geser 4px | 150ms | ease-out |
| Tombol `:active` | Skala 0.98 | 100ms | ease-out |
| Kartu hover | Naik 2px, `shadow-raised` | 200ms | ease-out |
| Foto di kartu hover | Zoom 1.04 | 300ms | ease-out |
| FAQ | Ikon berputar (transform), isi tampil dengan opacity. **Tinggi tidak dianimasikan** | 200ms | ease-in-out |
| Section masuk viewport | **Ditunda.** Skill menyarankan reveal halus 300-400ms, tetapi menambah JS dan risiko CLS, bukan bagian MVP | - | - |

`prefers-reduced-motion: reduce` mematikan semua gerak kecuali perubahan warna. Hanya `transform` dan `opacity` yang dianimasikan. Animasi keluar sekitar 30% lebih singkat dari masuk.

### 5.11 Aturan state (satu matriks, berlaku semua komponen)

| Komponen | Default | Hover | Focus-visible | Active | Disabled | Error / Loading |
|---|---|---|---|---|---|---|
| Button `primary` | `accent` + `on-accent` | `accent-hover`, panah geser 4px | Cincin 2px `focus`, offset 2px (`focus-on-dark` di latar gelap). **Tidak pernah oranye** | Skala 0.98 | Opasitas 50%, `not-allowed` | Loading: label "Membuka WhatsApp…", disabled ±1,5 detik |
| Button `secondary` | `primary` + `on-primary` | `primary-hover` | Sama | Skala 0.98 | Sama | - |
| Button `outline` | Border `primary` | Fill `bg-tint` | Sama | Skala 0.98 | Sama | - |
| Button `on-dark` | Border `border-on-dark-strong` | Fill `hover-on-dark` | Cincin `focus-on-dark` | Skala 0.98 | Sama | - |
| Input/select | Border `border` | Border `link` | Border `focus` 2px + halo `focus-ring` | - | Fill `bg-subtle`, `text-muted` | Border `danger`, pesan `small` `danger` + ikon `alert-circle`, `aria-describedby`. **Tidak hanya warna** |
| Kartu klik | `shadow-card` | Naik 2px, `shadow-raised`, foto zoom | Cincin 2px `focus` di seluruh kartu | - | - | - |
| FAQ `summary` | Lingkaran `bg-tint` | Latar baris `bg-subtle` | Cincin `focus` | - | - | Terbuka: lingkaran `primary`, ikon ×  |
| Link / nav link | `link` / `text` | Garis bawah, `primary` | Cincin `focus` | - | - | Aktif: `aria-current="page"` + garis bawah 2px |
| Footer link | `text-muted-on-dark` | `text-on-dark` + garis bawah | Cincin `focus-on-dark` | - | - | - |
| Proof bar, stat-card | Statis | Tidak interaktif, tidak ada hover | - | - | - | Tidak ada |

Aturan umum: setiap elemen interaktif punya `cursor-pointer`, transisi 100-300ms (bukan 0ms), target ≥ 44, dan fokus terlihat. Tidak ada state yang hanya mengandalkan warna.

---

## 6. Tiga Larangan Slop Spesifik Project Ini

| # | Larangan | Terlihat seperti | Gantinya | Cara cek |
|---|---|---|---|---|
| 1 | **Bukti palsu atau tidak relevan** | Logo/merek/sertifikasi nyata (Google, Amazon, "10+ Certifications"), angka tanpa satuan atau tak relevan ("280.6k members"), testimoni tanpa penanda dummy | Wordmark fiktif berlabel "Contoh klien", angka cold room (tahun, ruang terpasang, teknisi, jam respon) dengan satuan, semuanya `badge-dummy` dan `isDummy` | Cari nama merek nyata di `src/`. Setiap angka punya satuan. Setiap data dummy punya flag |
| 2 | **Teks template dan CTA kembar** | Lorem ipsum, FAQ identik atau definisi generik ("Apa itu cold storage?"), dua tombol sama label dalam satu layar, klaim "solusi terbaik" tanpa angka, label UI berbahasa Inggris | Copy Indonesia formal-ringan, FAQ dari keberatan nyata dengan jawaban berangka, satu `primary` per area, label berbeda tiap tombol | `grep -ri "lorem"` kosong. Tidak ada pertanyaan ganda. Hitung tombol `primary` per layar = 1 |
| 3 | **Dekorasi tanpa fungsi dan bentuk campur-aduk** | Garis hatch, panah doodle, busur seperempat lingkaran, blok warna offset di belakang foto, sudut notch, gradasi ungu-pink, blur kaca, bayangan neon, tombol pill di satu tempat dan kotak di tempat lain, aksen kedua (lime) | Foto nyata (atau `ImagePlaceholder`), whitespace, garis 1px `border`. Satu bahasa bentuk: `control` / `surface` / `pill` hanya untuk chip | Tidak ada warna di luar token. Tidak ada `backdrop-filter`. Tombol tidak ada yang `pill`. Dekorasi tanpa alasan di Decision Log dihapus |

---

## 7. Decision Log

Tiap baris: keputusan, **dipakai dari**, **dibuang dari**, dan alasannya. "Skill" = hasil pencarian ui-ux-pro-max yang dijalankan sungguhan.

| # | Keputusan | Dipakai dari | Dibuang | Alasan |
|---|---|---|---|---|
| 1 | Macrostructure **Hero-Form Split → Bukti → Penutup** | **Conoz** (form menempel di hero, bukti angka di atasnya). Skill: pola "Trust & Authority + Conversion" (hero → proof → solusi → CTA) | **InverCold** (hero tengah berbingkai tanpa form, dua tombol) | Preferensi "flow langsung ke contact". Form di hero memangkas satu klik. Pola skill mengonfirmasi urutan bukti sebelum solusi |
| 2 | Kepala section rata kiri | Conoz | InverCold (rata tengah) | Lebih cepat dipindai, konsisten dengan hero kiri |
| 3 | Blok tambahan: pengaplikasian, kalkulator, alur kerja, portofolio, testimoni, FAQ | Preferensi Sugiharto (pengaplikasian, alur kerja, testimoni). FAQ dari pola **InverCold** | Facility dan About InverCold (tidak ada padanan di Arktika). Grid 8 layanan InverCold | Conoz dan InverCold sama-sama tanpa testimoni dan alur kerja. Arktika hanya punya 3 lini layanan |
| 4 | Navy-biru dasar + putih + ice | Preferensi. Ditegaskan oleh **InverCold** (biru dasar + satu aksen) dan skill (navy + CTA kontras) | Hitam/krem (Conoz) | Biru = dingin/industri |
| 5 | Aksen **oranye safety**, bukan lime | **Conoz** (oranye aksi). Selaras APD lapangan | **InverCold** (lime). Skill menyarankan CTA biru (`#0369A1`) | Lime di putih hanya 1,24-1,27:1, tidak bisa jadi teks, ikon, atau border, jadi harus mengandalkan blok dekoratif (dilarang di 6). Oranye komplementer biru, teks navy di atasnya 5,45:1. Biru sebagai CTA melebur dengan warna dasar, aksen "nyentrik" hilang |
| 6 | Teks di atas aksen = navy | Hasil hitung kontras | Teks putih di oranye | Putih di oranye 2,85:1 (gagal) |
| 7 | Anggaran oranye maks. 3 elemen di layar pertama | Conoz (oranye ≤10% layar) diperketat | Oranye di 4 peran seperti lime InverCold | Aksen yang ada di mana-mana berhenti menjadi penanda aksi |
| 8 | Hex hanya di layer token, transparansi jadi token, komponen hanya alias | Skill (stack Astro: gunakan CSS variables untuk theming; prioritas 6: "Raw hex in components" anti-pattern) | Pengubah opasitas Tailwind (`/40`) dan `rgb()` di bayangan draft-v2 | Satu tempat untuk mengganti warna. Aturan bisa dicek dengan grep. Aturan "teks di atas oranye = navy" terkunci di alias, tidak bergantung ingatan AI |
| 9 | Pairing **Archivo + IBM Plex Sans (+ Plex Mono)** | Karakter dari kebutuhan teknis; Plex Mono dari keputusan draft-v2 | Plus Jakarta Sans (keputusan draft-v2). Poppins-like (**Conoz**). Sans geometris bulat (**InverCold**) | Ketiganya generik dan ramah-konsumer. Skill sendiri melabeli Plus Jakarta Sans sebagai pairing B2B SaaS/enterprise onboarding. Perlu uji render (3.4); fallback tersedia. PRD sudah disamakan |
| 10 | Heading dua warna (kata kunci `text-key`) | **InverCold** | Heading satu warna polos | Hirarki dan penekanan tanpa elemen tambahan. Warna dipilih navy-500 (bukan oranye) agar anggaran aksen aman. Lolos hanya untuk teks besar (≥3:1), maka dibatasi ke H2 |
| 11 | Eyebrow uppercase di atas H2 | **Conoz** | Eyebrow berikon | Penanda topik murah; ikon menambah aset tanpa fungsi |
| 12 | Tombol radius `control` 10px, bukan pill | Kebutuhan teknis dan tegas | Pill di **Conoz** dan **InverCold** | Pill terasa konsumer. InverCold sendiri tidak konsisten (pill di hero, kotak 8px di form) |
| 13 | Tiga token radius | Rentang radius kartu 12-20 di Conoz, 12-28 di InverCold diringkas | Lima tingkat di draft-v2 (sm dan xl tidak dipakai komponen mana pun) | Satu sistem yang bisa diingat dan dicek |
| 14 | Spacing lega: 96 desktop, 64 mobile | Titik temu **Conoz** (80-100) dan **InverCold** (96-120) | Padding 20 dan 28 di draft-v2 (di luar skala) | Satu skala 4px. Kesan premium dan tenang. Skill dial density 3/10 "Spacious" |
| 15 | Form di hero, label terlihat, field lengkap | **Conoz** (posisi), **InverCold** (label di atas field, tinggi 40-48, textarea) | Placeholder sebagai label (Conoz). Checkbox persetujuan dan pemilih kode negara (InverCold) | Skill (forms): label terlihat. Alur WhatsApp cukup dengan catatan teks; checkbox dan kode negara menambah friksi untuk pasar Indonesia |
| 16 | Proof bar: angka besar berulang + strip wordmark placeholder | **Conoz** (angka besar, muncul 5x) | Strip logo merek nyata dan "10+ Certifications" (**InverCold**). Kartu statistik kaca 60% (Conoz) | Merek nyata melanggar aturan PRD 8 dan terlihat palsu. Kaca 60% gagal kontras di foto terang (slate-300 3,19). Solid 90% lolos |
| 17 | FAQ: baris bergaris tipis, ikon lingkaran, satu terbuka | **InverCold** | Isi FAQ generik dan identik dari InverCold. Animasi tinggi | Pola visualnya bersih dan mudah dipindai. Isinya diganti pertanyaan nyata. `<details name>` tanpa JS |
| 18 | Footer gelap solid, 4 kolom, tanpa ikon sosial palsu | **InverCold** (footer solid), warna navy-950 | Footer biru terang dan ikon sosial placeholder | Konsisten dengan blok gelap lain; ikon tanpa akun nyata adalah bukti palsu |
| 19 | Kartu berfoto, hirarki lewat urutan | **Conoz** (kartu layanan berfoto) | Kartu "aktif" solid biru, badge melayang, blok lime offset (**InverCold**), sudut notch (**Conoz**) | Kartu Arktika berfoto sehingga fill solid tidak cocok. Dekorasi rumit dan rawan rusak di responsif |
| 20 | Foto manusia berAPD dan alat nyata | **Conoz** | Foto fasilitas tanpa orang (**InverCold**) | Preferensi: "para pekerja, alat meyakinkan" |
| 21 | Topbar jalur Service Darurat | **Conoz** (topbar kontak) | Topbar pengumuman "New" (**InverCold**) | Jalur darurat nyata untuk bisnis service. Pengumuman tidak punya isi |
| 22 | Motion halus, scroll reveal ditunda | Skill (motion 3/10, subtle) | Reveal saat scroll untuk MVP | Menambah JS dan risiko CLS tanpa menambah kepercayaan |
| 23 | EverGreen dan RooFix tidak dipakai | - | Keduanya | Tidak ada ekstraksi di vault. Tidak ada dasar untuk menyalin pola dari referensi yang belum dibaca |
| 24 | Situs **multi-halaman** dengan rute final sejak S0 | Keputusan Sugiharto (2026-11-29), PRD 5.1 | Catatan "V1 hanya anchor lokal" di draft-v3 awal | Tujuannya website beberapa halaman, bukan satu halaman. Anchor sementara akan dibongkar lagi di S4-S5 |
| 25 | Kalkulator = **alat bantu**, tombolnya `secondary` | Keputusan Sugiharto (2026-11-29) | Tombol `primary` dan label "konversi sekunder" | Titik konversi tetap dua (hero, penutup). Tidak ada titik ketiga yang bersaing dengan form hero |
| 26 | Anchor tidak dipakai lagi | Keputusan Sugiharto (2026-11-29) | Anchor sebagai sumber kebenaran | Sudah usang. Isinya yang masih relevan dipindah ke PRD (bagian 1, 9, 10) |

---

## 8. Layout Beranda (urutan dan spesifikasi per blok)

Satu `h1` hanya di hero. Latar mengikuti 1.1.

| # | Blok | Latar | Layout desktop | Layout mobile | Tujuan |
|---|---|---|---|---|---|
| 1 | Topbar | `bg-dark` | Satu baris, dua sisi | Disembunyikan | Jalur darurat |
| 2 | Navbar | `bg` | Logo / 5 link / CTA | Logo / menu | Orientasi |
| 3 | Hero | `bg-dark` + foto + `scrim` | 2 kolom: teks 55%, form 40% | Teks → bukti → form, bertumpuk | Konversi utama |
| 4 | Proof bar | `bg` | 4 angka mono + strip 6 wordmark | Grid 2x2 + strip 3x2 | Bukti angka |
| 5 | Layanan | `bg-subtle` | 3 `service-card` | Bertumpuk | Apa yang dijual |
| 6 | Pengaplikasian | `bg` | Grid 3x2 `application-card` | Bertumpuk (2 kolom di tablet) | Cara dipakai di industri |
| 7 | Kalkulator | `bg-subtle` | 2 kolom: form kiri, hasil kanan | Form lalu hasil | Alat bantu (bukan konversi) |
| 8 | Alur kerja | `bg-dark` | 6 `step-card` horizontal bergaris | Timeline vertikal | Transparansi proses |
| 9 | Portofolio | `bg` | 3 `project-card` + tautan semua | Bertumpuk | Bukti kerja |
| 10 | Testimoni | `bg-subtle` | Scroll-snap 3 tampil | 1,2 tampil | Kepercayaan sosial |
| 11 | FAQ | `bg` | 2 kolom (5.5) | 1 kolom | Hilangkan keraguan |
| 12 | Penutup + kontak | `bg-dark` | Ajakan kiri, `contact-card` kanan | Bertumpuk | Konversi akhir |
| 13 | Footer | `bg-dark` | 4 kolom | Bertumpuk | Navigasi akhir |

Batas atas 13 blok. Bila padat saat review, buang blok 11 (FAQ) lebih dulu, lalu pindahkan blok 9 ke halaman terpisah. **Jangan menambah blok tanpa membuang satu.**

Catatan ritme: blok 11 (`bg`) bertetangga dengan blok 12 (`bg-dark`) dan blok 10 (`bg-subtle`), sehingga tidak ada dua blok berlatar sama berurutan.

### 8.1 Hero (detail)

| Elemen | Spesifikasi |
|---|---|
| Latar | `ImagePlaceholder` penuh + gradasi `scrim` (kiri) → `scrim-soft` (kanan). Overlay di bawah teks minimal 75%, diuji dengan foto paling terang. Tinggi min 640 desktop, mobile mengikuti isi. **Bukan kartu berbingkai** |
| Eyebrow | "KONTRAKTOR COLD ROOM MEDAN", `eyebrow`, `accent-on-dark` |
| H1 | `display`, `text-on-dark`, maksimal 8 kata, 2-3 baris, rata kiri |
| Sub | `body-lg`, `text-muted-on-dark`, maksimal 2 baris: apa (bangun, service, sparepart) + area (Sumatera Utara dan Aceh) |
| CTA | `on-dark` "Hitung Estimasi Ruang" (menuju `#kalkulator`) + `link` "Lihat Portofolio". **`primary` di hero hanya satu: submit form.** Di bawahnya baris kecil telepon service |
| Bukti | Dua `stat-card` di atas form: `scrim` solid, tanpa blur, border `border-on-dark`, angka `text-on-dark` mono |
| Form card | `bg`, radius `surface`, `shadow-raised`, padding 24. Judul "Minta Penawaran" `h3`. 4 field (5.2). Submit `primary` penuh |
| Mobile | Form turun di bawah CTA, tetap di dalam hero, tanpa sticky form |

### 8.2 Kalkulator (detail UI)

| Elemen | Spesifikasi |
|---|---|
| Input | Panjang, lebar, tinggi (m), jenis ruang, jenis produk. Satuan sebagai sufiks di dalam field |
| Hasil | Kartu `bg-tint` dengan `stat`: volume (m³), suhu target (°C), kapasitas kasar (ton). Disclaimer `small` "Estimasi awal, bukan penawaran" |
| CTA hasil | `secondary` "Kirim hasil ini via WhatsApp", membawa angka ke pesan WA. Kalkulator adalah **alat bantu, bukan titik konversi**, jadi tombolnya bukan `primary` |
| State | Awal: hasil "—" dan petunjuk. Error: pesan per field. Angka mengubah hasil langsung tanpa tombol hitung ulang |

### 8.3 Alur kerja (detail)

Enam langkah, urutan tetap: **Konsultasi → Survey Lokasi → Desain & Penawaran → Pengadaan & Instalasi → Uji Suhu & Serah Terima → Service Berkala.** Tiap langkah: chip durasi mono dan keluaran yang diterima klien. Garis penghubung 2px `link`, titik nomor lingkaran `pill` 40 `accent-on-dark` berangka `on-accent` (satu-satunya oranye di blok ini).

---

## 9. Halaman Lain (pola, bukan blok baru)

| Halaman | Struktur ringkas | Komponen kunci |
|---|---|---|
| `/layanan/[slug]` | Page header → ringkasan + CTA → tabel "yang termasuk" → alur singkat → proyek terkait → FAQ layanan → CTA | `page-header`, tabel, `project-card` |
| `/spesifikasi` | Page header → tabel 3 kolom jenis ruang → catatan material panel → CTA | Tabel spesifikasi (5.8) |
| `/portofolio` | Filter chip sektor → grid `project-card` → CTA | Chip filter, tanpa JS berat |
| `/portofolio/[slug]` | Hero proyek → ringkasan spesifikasi (chip mono) → tantangan/solusi → hasil → testimoni terkait | `testimonial-card` |
| `/tentang` | Cerita singkat → angka → tim (kartu foto) → nilai kerja | `stat-card` |
| `/kontak` | Dua jalur: Proyek Baru (form) dan Service/Sparepart (WA langsung), peta placeholder, jam | `contact-card`, form |
| `/404` | Pesan singkat + 3 tautan | `link` |

`page-header`: `bg-dark`, padding 64, breadcrumb `small` `text-muted-on-dark`, H1 ukuran `h2` desktop, tanpa form.

## 10. Rencana Gambar

| Slot | Rasio | Isi yang dicari | Status |
|---|---|---|---|
| Hero | 16:9, min 2000px | Teknisi berAPD di depan pintu cold room, nada dingin | Placeholder |
| Layanan x3 | 4:5 | Instalasi panel, teknisi service, sparepart (kompresor/kondensing) | Placeholder |
| Pengaplikasian x6 | 4:3 | Interior ruang beku dengan rak/palet per sektor | Placeholder |
| Proyek x3 | 16:10 | Hasil instalasi, panel suhu, unit kondensing | Placeholder |
| Tentang | 4:3 | Tim di lokasi kerja | Placeholder |
| Tim x4 | 1:1 | Potret setengah badan dengan APD | Placeholder |

Saat foto asli masuk: tone dingin (sedikit biru), kontras sedang, wajah terlihat, tanpa filter berat. Foto hero diberi overlay sesuai 8.1. Nama berkas: `hero-teknisi-01.jpg`, `proyek-{slug}-01.jpg`.

## 11. Aksesibilitas dan Responsif (wajib lulus)

| Cek | Standar |
|---|---|
| Kontras teks | ≥ 4,5:1 sesuai 2.5 (teks besar ≥ 3:1 hanya untuk `text-key`) |
| Fokus keyboard | Terlihat di semua elemen interaktif, bukan oranye |
| Struktur | Satu `h1`, heading berurutan, landmark `header/main/footer/nav` |
| Gambar | Semua ber-`alt` bermakna, dekoratif `alt=""` |
| Form | Semua input ber-`label`, error terhubung `aria-describedby` |
| Area sentuh | ≥ 44px, jarak antar target ≥ 8px |
| Mobile 360px | Tanpa scroll horizontal, tombol tidak terpotong, sticky bar tidak menutup konten |
| Gerak | Menghormati `prefers-reduced-motion` |
| Bahasa | `<html lang="id">` |
| Viewport | `width=device-width, initial-scale=1, viewport-fit=cover`. Zoom tidak dimatikan |
| Skip link | "Lewati ke konten utama" sebagai fokus pertama |
| Anchor | Target tautan dalam halaman punya `scroll-margin-top` ≥ 96px (`--spacing-anchor`) |
| Gambar (performa) | Hero `loading="eager"` + `fetchpriority="high"`, lainnya `lazy`. WebP/AVIF lewat `astro:assets`. Rasio tetap |
| Font | `font-display: swap`. Fallback `system-ui`. Lihat 3.4 |
| Performa | CLS < 0.1, tanpa `backdrop-filter`, hanya `transform` dan `opacity` dianimasikan |

## 12. Aturan untuk Antigravity

| Lakukan | Jangan |
|---|---|
| Baca bagian `design.md` yang terkait sebelum membuat komponen | Mengarang warna, ukuran, radius, atau font di luar token |
| Memakai alias semantik (`bg-primary`, `text-on-accent`, `bg-bg-subtle`) | Hex, `rgb()`, `hsl()`, arbitrary value, pengubah opasitas, atau skala mentah (`bg-navy-900`) di komponen |
| Memakai tiga token radius dan sembilan angka spacing | `rounded-[..]`, `p-[..]`, `gap-5` |
| Satu sesi = satu kelompok blok | Meminta seluruh website dalam satu room |
| `ImagePlaceholder` untuk setiap foto | Meng-generate atau mengunduh foto |
| Teks di atas oranye = navy | Teks putih di oranye, fokus oranye |
| Menandai data dummy dengan `badge-dummy` dan `isDummy` | Memakai merek, perusahaan, atau sertifikasi nyata |
| Laporkan: token yang dipakai, komponen yang dibuat, hal yang tidak terpenuhi | Menambah dependency atau efek di luar dokumen tanpa alasan |
| Bahasa Indonesia formal-ringan untuk label UI | Bahasa Inggris untuk label UI |

## 13. Checklist Review Per Sesi

Perintah cek (jalankan di root proyek, semua harus **kosong**):

```bash
# 1. Warna inline di luar global.css
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(" src --include=*.astro --include=*.ts --include=*.js --include=*.css --exclude=global.css

# 2. Arbitrary value dan pengubah opasitas
grep -rnE "\[(#|rgb|[0-9.]+(px|rem))|(bg|text|border|ring|fill|stroke|from|to|via|divide|outline)-[a-z0-9-]+/[0-9]+" src --include=*.astro

# 3. Skala warna mentah di komponen
grep -rnE "(bg|text|border|ring|fill|stroke|from|to|via|divide|outline)-(navy|ice|orange|slate|ink|white|black|gray)\b" src/components src/pages src/layouts

# 4. Radius dan efek terlarang
grep -rnE "rounded-(sm|md|lg|xl|2xl|3xl|full)\b|backdrop-blur|backdrop-filter" src
```

- [ ] Empat perintah di atas kosong
- [ ] Hanya token dari bagian 2-4 yang dipakai
- [ ] Tombol oranye berteks navy, tidak ada tombol `pill`
- [ ] Setiap input punya label terlihat
- [ ] 360px bersih
- [ ] CTA konsultasi terlihat tanpa scroll
- [ ] Semua foto `ImagePlaceholder`
- [ ] Data dummy bertanda
- [ ] Tidak ada blok di luar tabel 8
- [ ] Tidak ada target sentuh di bawah 44px
- [ ] Maksimal 3 elemen oranye di layar pertama desktop
- [ ] Tiga larangan di bagian 6 lolos
- [ ] Lighthouse mobile: CLS < 0.1
- [ ] Skip link, `lang="id"`, `aria-label` pada tombol ikon ada

## 14. Riwayat Revisi

| Versi | Tanggal | Perubahan | Dasar |
|---|---|---|---|
| draft-v1 | 2026-11-21 | Dokumen pertama | Referensi Conoz, preferensi, Anchor |
| draft-v2 | 2026-11-22 | Alias semantik, anggaran oranye, target sentuh 44px, accordion tanpa animasi tinggi, tipografi fluid, dll | Review dengan tabel prioritas SKILL.md. Bukan hasil pencarian database skill |
| **draft-v3** | **2026-11-28** | **Disintesis dengan InverCold.** Bagian baru: Macrostructure (pola utama dan terlarang), aturan token (dilarang hex/rgb inline, token transparansi), pairing Archivo + IBM Plex, sistem radius 3 token, skala spacing 9 angka, spesifikasi FAQ/proof bar/footer, matriks state, 3 larangan slop, Decision Log, perintah grep. Skala spasi dirapikan (20 dan 28 diganti 16 dan 24) | Skill dijalankan sungguhan: design-system, typography, landing, stack astro, google-fonts. Kontras dihitung ulang. **Belum diuji render** (font, 360px) |
| **draft-v3.1** | **2026-11-29** | Multi-halaman dengan rute final (5.7), kalkulator jadi alat bantu dengan tombol `secondary` (5.1, 8.2, 1.1), rujukan ke Anchor dihapus, Decision Log 24-26 | Keputusan Sugiharto setelah review konflik PRD, DESIGN, SITEMAP |

## Related
[[PRD - Arktika Cold Storage]] · [[SITEMAP]] · [[Reference - Conoz UI Extraction]] · [[Reference - InverCold UI Extraction]] · [[Company Profile - Arktika Solusi Pendingin]]
