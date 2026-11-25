---
project: Arktika Cold Storage
status: draft-v2
tags:
  - vibecoding
  - design-system
  - tokens
  - studycase
type: design
updated: 2026-11-22
---
# design.md - Arktika Cold Storage

> Dokumen desain utama. Satu-satunya sumber untuk warna, tipografi, spacing, komponen, dan spesifikasi blok. Gabungan dari Design System + Tokens.
> Dasar: [[Reference - Conoz UI Extraction]] (pola layout), preferensi pribadi Sugiharto, [[Anchor - Arktika Cold Storage]], [[Company Profile - Arktika Solusi Pendingin]].
> Kontras sudah dihitung (WCAG), bukan tebakan. Konten/copy: Antigravity menyusun data dummy di `src/data/` (`content.md` opsional), fitur dan scope di [[PRD - Arktika Cold Storage]].

## 0. Prinsip Desain (maksimal 6, dipakai untuk memutuskan semua hal yang tidak tertulis)

| # | Prinsip | Artinya dalam praktik |
|---|---|---|
| 1 | **Bukti sebelum kesan** | Setiap klaim didampingi angka, foto, atau data teknis. Tidak ada blok yang hanya dekoratif |
| 2 | **Satu blok, satu tujuan** | Pengunjung bisa menjawab "blok ini untuk apa" dalam 3 detik |
| 3 | **Pindai, jangan baca** | Tabel, angka mono, chip, daftar pendek. Paragraf maksimal 3 baris |
| 4 | **CTA selalu terjangkau** | Konsultasi/WA terlihat tanpa scroll di setiap layar. Sticky di mobile |
| 5 | **Dingin dan tenang, aksen tegas** | Biru-putih dominan, oranye hanya untuk aksi |
| 6 | **Sederhana dulu** | Jika ragu antara efek dan kejelasan, pilih kejelasan |

## 1. Keputusan Arah (dari referensi dan preferensi)

| Topik | Keputusan | Alasan |
|---|---|---|
| Warna dasar | Navy-biru + putih + tint es (biru sangat muda) | Preferensi: biru melambangkan dingin/industri |
| Aksen | **Oranye safety** `#FF6B1A`, hanya untuk CTA dan highlight | Preferensi: satu warna nyentrik di luar palet tapi tetap cocok. Oranye komplementer biru, kontras tertinggi. Selaras dengan Conoz dan APD lapangan |
| Teks di atas oranye | **Navy**, bukan putih | Putih di oranye hanya 2,85:1 (gagal). Navy 5,45:1 |
| Bentuk tombol | Radius 10px, bukan pill | Pill di Conoz terasa konsumer/ramah. Arktika perlu teknis dan tegas |
| Sudut "notch" Conoz | **Tidak dipakai** di MVP | Rumit, mudah rusak di responsif, tidak menambah kepercayaan |
| Form di hero | **Dipakai** | Inti preferensi: flow langsung ke contact |
| Placeholder sebagai label | **Dilarang** | Label selalu terlihat |
| Blok baru dibanding Conoz | Pengaplikasian industri, Alur kerja, Testimoni, Logo/sektor klien, FAQ | Celah Conoz terhadap preferensi (kepercayaan B2B skala besar) |
| Font | Plus Jakarta Sans + IBM Plex Mono | Keputusan Anchor. Mono untuk angka dan satuan (°C, ton, m³) |
| Mode gelap | Tidak ada | Di luar scope MVP |

## 2. Design Tokens

### 2.1 Warna

| Token | Hex | Peran |
|---|---|---|
| `navy-950` | `#06182E` | Latar gelap terdalam: hero, footer, section alur kerja, topbar |
| `navy-900` | `#0A2540` | Biru utama gelap. Heading di latar terang, **teks di atas oranye**, tombol sekunder |
| `navy-800` | `#0F3A66` | Hover tombol navy, gradasi hero |
| `navy-700` | `#14508F` | Biru aksi: link, eyebrow di latar terang, ikon, tombol outline |
| `navy-500` | `#2F7FC8` | Garis, border aktif, ikon besar (bukan teks) |
| `ice-100` | `#E8F1FA` | Wadah ikon, chip, tint biru |
| `ice-50` | `#F4F8FC` | Latar section selang-seling |
| `white` | `#FFFFFF` | Latar utama, kartu |
| `ink` | `#0B1220` | Teks heading/utama di latar terang |
| `slate-700` | `#334155` | Teks body kuat |
| `slate-600` | `#475569` | Teks body, deskripsi |
| `slate-300` | `#CBD5E1` | Border, divider, teks body di latar gelap |
| `orange-500` | `#FF6B1A` | **Aksen**: CTA utama, angka highlight di latar gelap |
| `orange-600` | `#F05A0A` | Hover/active CTA utama |
| `orange-700` | `#B23F00` | Teks oranye di latar terang (eyebrow aksen, link penting) |
| `orange-100` | `#FFE9DC` | Tint latar badge aksen |
| `success` | `#17794A` | Validasi sukses |
| `danger` | `#B42318` | Error, Service Darurat bila perlu |

**Peran warna per area layar (patokan proporsi):** netral (putih/ice/navy gelap) sekitar 90%, biru aksi 7%, oranye maksimal 3%.

**Anggaran oranye:** maksimal **3 elemen oranye** di layar pertama desktop (chip Service Darurat, eyebrow hero, tombol primary form). Angka statistik di latar gelap berwarna **putih**, bukan oranye.

**Alias semantik (wajib dipakai komponen).** Komponen memanggil alias ini, bukan skala mentah (`navy-900`, `orange-500`). Dengan begitu aturan "teks di atas oranye = navy" terkunci lewat `on-accent`, bukan bergantung pada ingatan AI.

| Alias | Menunjuk ke | Dipakai untuk |
|---|---|---|
| `primary` / `on-primary` / `primary-hover` | navy-900 / putih / navy-800 | Tombol secondary, heading terang |
| `accent` / `on-accent` / `accent-hover` | orange-500 / **navy-900** / orange-600 | Tombol primary dan chip darurat |
| `accent-text` | orange-700 | Teks aksen di latar terang |
| `bg` / `bg-subtle` / `bg-tint` / `bg-dark` | putih / ice-50 / ice-100 / navy-950 | Latar section dan kartu |
| `text` / `text-muted` | ink / slate-600 | Teks di latar terang |
| `text-on-dark` / `text-muted-on-dark` | putih / slate-300 | Teks di latar gelap |
| `link` | navy-700 | Tautan |
| `border` | slate-300 | Garis dan pemisah |
| `focus` | navy-500 (putih di latar gelap) | Ring fokus |

### 2.2 Kontras terverifikasi

| Pasangan | Rasio | Boleh untuk |
|---|---|---|
| ink di putih | 18,72 | Semua teks |
| slate-600 di putih / ice-50 / ice-100 | 7,58 / 7,10 / 6,64 | Body |
| putih di navy-900 / navy-700 / navy-950 | 15,54 / 8,16 / 17,83 | Semua teks |
| slate-300 di navy-950 | 12,01 | Body di latar gelap |
| **navy-900 di orange-500** | **5,45** | Label tombol CTA |
| navy-900 di orange-600 (hover) | 4,57 | Label tombol hover |
| orange-500 di navy-950 | 6,26 | Angka/teks aksen di latar gelap |
| orange-700 di putih / ice-50 | 5,83 / 5,46 | Eyebrow/link aksen di latar terang |
| navy-700 di putih / ice-100 | 8,16 / 7,15 | Link, eyebrow |
| success di putih, danger di putih | 5,43 / 6,57 | Pesan status |
| navy-500 di putih | 4,21 | **Hanya** ikon dan border (3:1), bukan teks |
| Ring fokus navy-500 di putih / ice-50 / ice-100 | 4,21 / 3,94 / 3,69 | Lulus 3:1 untuk indikator fokus |
| Kartu statistik di atas foto, navy-950 **90%** (kasus terburuk: foto putih) | putih 13,58 · slate-300 9,15 · oranye 4,77 | Dipakai. Versi 60% tidak dipakai: slate-300 3,19 dan oranye 1,66 (gagal) |

**Dilarang:** teks putih di atas oranye (2,85). Teks `orange-500` di atas putih (2,85). Teks `navy-500` untuk paragraf.

### 2.3 Tipografi

| Token | Keluarga | Desktop (≥1024) | Mobile | Bobot | Tracking | Pakai untuk |
|---|---|---|---|---|---|---|
| `display` | Plus Jakarta Sans | 56/64 | 36/42 | 800 | -0.02em | H1 hero (satu per halaman) |
| `h2` | Plus Jakarta Sans | 40/48 | 28/34 | 700 | -0.015em | Judul section |
| `h3` | Plus Jakarta Sans | 24/32 | 20/28 | 700 | -0.01em | Judul kartu |
| `h4` | Plus Jakarta Sans | 18/26 | 17/24 | 600 | 0 | Sub-judul, label grup |
| `body-lg` | Plus Jakarta Sans | 18/30 | 17/28 | 400 | 0 | Sub-headline hero, lead section |
| `body` | Plus Jakarta Sans | 16/26 | 16/26 | 400 | 0 | Paragraf standar |
| `small` | Plus Jakarta Sans | 14/22 | 14/22 | 500 | 0 | Meta, caption kartu, nav link |
| `caption` | Plus Jakarta Sans | 12/18 | 12/18 | 500 | 0.01em | Catatan kecil, disclaimer |
| `eyebrow` | Plus Jakarta Sans | 12/16 | 12/16 | 700 | 0.08em UPPERCASE | Label di atas H2 |
| `stat` | IBM Plex Mono | 48/56 | 36/40 | 600 | -0.01em | Angka statistik besar |
| `spec` | IBM Plex Mono | 15/22 | 14/22 | 500 | 0 | Nilai spesifikasi, suhu, ton, m³ |
| `button` | Plus Jakarta Sans | 15/20 | 15/20 | 700 | 0 | Label tombol |

Aturan: maksimal 2 bobot berbeda dalam satu kartu. Lebar baris paragraf maksimal 65 karakter (`max-w-prose`). Heading tidak diberi warna oranye. Angka dan satuan selalu `stat`/`spec` (mono), satuan memakai simbol (°C, m³, kg). Format angka Indonesia: titik untuk ribuan, koma untuk desimal (1.250 m³, 2,5 ton), lewat `Intl.NumberFormat('id-ID')`. Tanda minus memakai "−" (U+2212), bukan tanda hubung.

`caption` (12px) hanya untuk info non-esensial. Disclaimer, syarat, dan pesan error memakai `small` (14px) minimal. Ukuran `display`, `h2`, `h3`, dan `stat` bersifat **fluid** (nilai `clamp()` di snippet 2.6): 36→56, 28→40, 20→24, 36→48 px antara layar 360 dan 1024px. Ukuran lain tetap.

### 2.4 Spacing, radius, bayangan

| Kategori | Token | Nilai |
|---|---|---|
| Skala spasi (basis 4px) | `1,2,3,4,6,8,12,16,24` | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Padding section | | 64px mobile, 96px ≥1024 |
| Container | `max-w` | 1200px, padding sisi 20px mobile / 32px tablet / 48px desktop |
| Gap grid kartu | | 24px (16px mobile) |
| Padding dalam kartu | | 24px (20px mobile) |
| Radius | `sm / md / lg / xl / full` | 6 / 10 / 16 / 24 / 9999 |
| Radius per komponen | | Tombol & input `md`, kartu `lg`, foto `lg`, chip `full`, kartu form hero `lg` |
| Bayangan `card` | | `0 1px 2px rgba(10,37,64,.06), 0 8px 24px rgba(10,37,64,.08)` |
| Bayangan `raised` | | `0 16px 40px rgba(10,37,64,.16)` |
| Border default | | 1px `slate-300` |

Breakpoint: `sm 640` · `md 768` · `lg 1024` · `xl 1280`. **Desain mobile-first, uji wajib di 360px.**

### 2.5 Motion

| Elemen | Perilaku | Durasi | Easing |
|---|---|---|---|
| Tombol hover | Warna lebih gelap, ikon panah geser 4px | 150ms | ease-out |
| Kartu hover | Naik 2px, bayangan `raised` | 200ms | ease-out |
| Foto di kartu hover | Zoom 1.04 | 300ms | ease-out |
| Section masuk viewport | **Ditunda, tidak dipakai di MVP.** Dekoratif, menambah JS dan risiko CLS | - | - |
| Accordion | Memakai `<details>`/`<summary>`. Ikon berputar (transform), isi muncul dengan opacity. **Tinggi tidak dianimasikan** | 200ms | ease-in-out |
| Tombol ditekan (`:active`) | Skala 0.98 | 100ms | ease-out |

`prefers-reduced-motion: reduce` mematikan semua gerak kecuali perubahan warna. Hanya `transform` dan `opacity` yang dianimasikan. Animasi keluar (menutup menu, accordion) sekitar 30% lebih singkat dari animasi masuk.

### 2.6 Snippet token (Tailwind v4, `src/styles/global.css`)

```css
@import "tailwindcss";

@theme static {
  /* Hapus palet bawaan Tailwind agar hanya token di bawah yang tersedia */
  --color-*: initial;

  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --color-navy-950: #06182E;
  --color-navy-900: #0A2540;
  --color-navy-800: #0F3A66;
  --color-navy-700: #14508F;
  --color-navy-500: #2F7FC8;
  --color-ice-100: #E8F1FA;
  --color-ice-50: #F4F8FC;
  --color-ink: #0B1220;
  --color-slate-700: #334155;
  --color-slate-600: #475569;
  --color-slate-300: #CBD5E1;
  --color-orange-500: #FF6B1A;
  --color-orange-600: #F05A0A;
  --color-orange-700: #B23F00;
  --color-orange-100: #FFE9DC;
  --color-success: #17794A;
  --color-danger: #B42318;

  --color-white: #FFFFFF;

  /* Token khusus navigasi & touch */
  --spacing-touch: 44px;
  --spacing-anchor: 96px;

  /* Alias semantik: komponen memakai ini, bukan skala mentah */
  --color-primary: var(--color-navy-900);
  --color-on-primary: var(--color-white);
  --color-primary-hover: var(--color-navy-800);
  --color-accent: var(--color-orange-500);
  --color-on-accent: var(--color-navy-900);
  --color-accent-hover: var(--color-orange-600);
  --color-accent-text: var(--color-orange-700);
  --color-bg: var(--color-white);
  --color-bg-subtle: var(--color-ice-50);
  --color-bg-tint: var(--color-ice-100);
  --color-bg-dark: var(--color-navy-950);
  --color-text: var(--color-ink);
  --color-text-muted: var(--color-slate-600);
  --color-text-on-dark: var(--color-white);
  --color-text-muted-on-dark: var(--color-slate-300);
  --color-link: var(--color-navy-700);
  --color-border: var(--color-slate-300);
  --color-focus: var(--color-navy-500);

  /* Tipografi fluid, layar 360px sampai 1024px */
  --text-display: clamp(2.25rem, 1.575rem + 3.012vw, 3.5rem);
  --text-display--line-height: 1.14;
  --text-h2: clamp(1.75rem, 1.343rem + 1.807vw, 2.5rem);
  --text-h2--line-height: 1.2;
  --text-h3: clamp(1.25rem, 1.114rem + 0.602vw, 1.5rem);
  --text-h3--line-height: 1.33;
  --text-stat: clamp(2.25rem, 1.843rem + 1.807vw, 3rem);
  --text-stat--line-height: 1.17;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;

  --shadow-card: 0 1px 2px rgb(10 37 64 / .06), 0 8px 24px rgb(10 37 64 / .08);
  --shadow-raised: 0 16px 40px rgb(10 37 64 / .16);
}
```

## 3. Komponen

### 3.1 Tombol

| Varian | Fill | Teks | Border | Hover | Dipakai |
|---|---|---|---|---|---|
| `primary` | orange-500 | **navy-900** | none | orange-600 | **Satu per area**: form hero, kalkulator, CTA penutup. Anggaran oranye di 2.1 |
| `secondary` | navy-900 | putih | none | navy-800 | Aksi kedua: Lihat Portofolio, Unduh |
| `outline` | transparan | navy-900 | 1.5px navy-900 | fill ice-100 | Aksi tersier di latar terang |
| `on-dark` | transparan | putih | 1.5px putih/40% | fill putih/10% | Aksi sekunder di latar gelap |
| `link` | none | navy-700, underline saat hover | none | navy-900 | Tautan "Lihat selengkapnya →" |

Ukuran: tinggi 48px (default), 44px (kecil, di navbar). **Tidak ada tombol di bawah 44px**, dan jarak antar target sentuh minimal 8px. Padding horizontal 24px. Ikon panah kanan (gaya Lucide `arrow-right`, 18px) pada CTA yang berpindah halaman/aksi. Fokus: ring 2px `navy-500` offset 2px (di latar gelap ring putih). **Fokus tidak pernah oranye.** Disabled: opasitas 50%, kursor not-allowed. Ditekan: skala 0.98. Tombol berisi ikon saja wajib `aria-label`.

### 3.2 Form

| Elemen | Spesifikasi |
|---|---|
| Label | Di atas field, `small` 600, ink. Wajib terlihat. Tanda wajib: `*` + teks "wajib" untuk pembaca layar |
| Input/select | Tinggi 48px, radius `md`, border 1px slate-300, fill putih, teks `body` ink |
| Placeholder | Hanya contoh format (mis. "0812 3456 7890"), `slate-600`, bukan pengganti label |
| Fokus | Border navy-500 2px + ring navy-500/25% |
| Error | Border danger, pesan `small` danger di bawah field dengan ikon `alert-circle`. Tidak hanya warna |
| Jarak | Antar field 16px, label ke field 6px |
| Submit | `primary` lebar penuh, label "Konsultasi via WhatsApp" + ikon |
| Helper bawah tombol | `caption` slate-600: estimasi waktu balas (data dummy) |
| Atribut input | `autocomplete` (name, organization, tel), `inputmode="tel"` untuk WhatsApp. Nomor Indonesia diterima dalam format 08…, +62…, dan 62… |
| Waktu validasi | Saat field kehilangan fokus (blur) dan saat submit, bukan di tiap ketikan. Setelah muncul error, validasi ulang tiap ketikan sampai valid |
| Saat submit | Fokus pindah ke field error pertama. Bila lolos: tombol berubah "Membuka WhatsApp…" (disabled sekitar 1,5 detik), lalu muncul tautan cadangan "WhatsApp tidak terbuka? Klik di sini" berisi `wa.me` yang sama |
| Status | Pesan status ditempatkan di area `aria-live="polite"` |

### 3.3 Kartu

| Kartu | Isi | Latar | Catatan |
|---|---|---|---|
| `service-card` | Foto 4:5 atas, ikon dalam wadah ice-100, judul `h3`, 2 baris deskripsi, tautan `link` | putih + `card` | 3 buah. Seluruh kartu bisa diklik |
| `application-card` | Foto 4:3, nama sektor `h4`, chip suhu mono, 2 baris "cara dipakai", chip jenis ruang | putih + `card` | 6 buah. Menjawab "pengaplikasiannya gimana" |
| `project-card` | Foto 16:10, nama proyek, lokasi, chip spesifikasi (m³, °C, durasi) | putih + `card` | 3 di beranda |
| `testimonial-card` | Kutipan maks 4 baris, inisial bulat, nama, jabatan, perusahaan, chip sektor, baris hasil mono, tag "Contoh" | putih + `card` | Lihat 3.7 |
| `stat-card` | Angka `stat`, label `small` | navy-950 solid 90% tanpa blur (di hero) atau ice-50 | Angka putih di latar gelap, `ink` di ice-50. Tidak oranye |
| `step-card` | Nomor mono, judul `h4`, 1 baris deskripsi, chip durasi, baris "Anda menerima: ..." | navy-900 di atas navy-950 | Alur kerja |
| `contact-card` | Baris ikon+label+detail, daftar WA Sales / WA Service / Alamat / Jam | putih + `card` | Halaman kontak dan CTA penutup |

### 3.4 Chip dan badge

| Varian | Spesifikasi |
|---|---|
| `chip` | Tinggi 28px, padding 12px, radius full, bg ice-100, teks navy-700 `small` 600 |
| `chip-spec` | Sama, teks `spec` mono |
| `badge-accent` | bg orange-100, teks orange-700, `caption` 700 UPPERCASE |
| `badge-dummy` | bg slate-300/40, teks slate-700, "CONTOH" — wajib pada testimoni dan angka dummy |

### 3.5 Tabel spesifikasi

Pola untuk halaman Spesifikasi (tidak ada di Conoz, wajib untuk B2B): header baris `ice-100` teks navy-900 `small` 700; baris zebra putih/ice-50; kolom pertama label `small` 600; sel nilai `spec` mono; satuan selalu ditampilkan; border horizontal 1px slate-300; di mobile berubah menjadi daftar kartu per baris (bukan scroll horizontal). Tiga kolom jenis ruang: Chiller, Cold Storage, Blast Freezer.

### 3.6 Navigasi

| Komponen | Spesifikasi |
|---|---|
| `Topbar` | Tinggi 44px, navy-950 (area klik chip setinggi baris). Kiri: jam kerja + area layanan (`small`, slate-300). Kanan: **"Service Darurat" dengan nomor** (chip oranye tinggi 28px, teks navy-900) dan WA Sales. Mobile: **disembunyikan** (StickyMobileBar sudah memuat Service Darurat dan WA Sales) |
| `Navbar` | Tinggi 72px, putih, border bawah 1px slate-300, sticky. Logo kiri, 5 link tengah (Beranda, Layanan, Spesifikasi, Portofolio, Tentang), CTA `secondary` kecil "Konsultasi" kanan (oranye dihemat untuk form hero). Link aktif: navy-900 + garis bawah 2px navy-500 + `aria-current="page"`. Mobile: ikon menu ber-`aria-label` dan `aria-expanded`, panel penuh, Esc menutup, fokus terkunci di dalam panel, scroll halaman dikunci saat terbuka, CTA di bawah. **V1:** semua tautan navigasi adalah anchor lokal dalam halaman (`#layanan`, `#kalkulator`, `#kontak`), bukan ke halaman multi-page yang belum dibuat. Tautan multi-page aktif mulai V2. |
| `StickyMobileBar` | Hanya <768px. Tinggi 64px ditambah `env(safe-area-inset-bottom)`, putih, bayangan atas. Dua tombol sama lebar: `primary` "WA Sales", `secondary` "Service Darurat" (ikon telepon). Konten halaman diberi padding bawah 72px |
| `Footer` | navy-950. 4 kolom: brand + ringkasan, layanan, perusahaan, kontak. Baris bawah: hak cipta dan catatan "Website studycase. Seluruh data fiktif." |

### 3.7 Testimoni dan bukti sosial (pembeda utama dari Conoz)

| Aturan | Detail |
|---|---|
| Susunan di beranda | Satu baris scroll-snap horizontal berisi 6 kartu, 3 tampil di desktop, 1,2 di mobile (sebagian kartu berikutnya mengintip sebagai petunjuk). Tombol panah ← → di desktop |
| Aksesibilitas carousel | Wadah `role="region"` + `aria-label="Testimoni klien"` + `tabindex="0"` agar bisa digulir dengan keyboard. Tombol panah ber-`aria-label` ("Testimoni sebelumnya", "Testimoni berikutnya"). `overscroll-behavior-x: contain`. Tanpa auto-play |
| Anatomi | Kutipan → hasil terukur (mono: "−20°C stabil", "Instalasi 21 hari") → identitas (nama, jabatan, perusahaan fiktif) → chip sektor |
| Variasi sektor | Minimal 4 sektor berbeda dalam 6 kartu |
| Penanda dummy | Semua kartu memakai `badge-dummy` "CONTOH". Perusahaan fiktif, bukan merek nyata |
| Logo/sektor strip | 6 wordmark placeholder abu-abu (teks, bukan logo nyata), grayscale, 40px tinggi, label kecil "Contoh klien" |
| Angka bukti | 4 angka di trust bar: tahun beroperasi, jumlah ruang terpasang, jumlah tim, target respon service. Seluruhnya dummy dan ditandai |

### 3.8 Ikon

Gaya Lucide (SVG inline), stroke 1.75px, ukuran 20 atau 24. Ikon fungsional dalam wadah 40px radius `md` bg ice-100 warna navy-700. Ikon CTA mengikuti warna teks tombol. Dilarang: emoji sebagai ikon, ikon berwarna oranye di latar putih (kontras 2,85).

### 3.9 ImagePlaceholder (wajib sampai foto asli ada)

Komponen `ImagePlaceholder` menggantikan semua foto. Isi: bg gradasi `ice-100` ke `ice-50`, garis diagonal halus, ikon `image` navy-500, teks `caption` "FOTO: [deskripsi slot]" dan rasio aspek. Dipakai bersama atribut `alt` final. Mengganti ke foto asli cukup dengan mengganti komponen ke `<Image>`. **Antigravity tidak boleh men-generate foto.**

## 4. Layout Beranda (urutan dan spesifikasi per blok)

Latar selang-seling untuk ritme: putih → ice-50 → putih → navy-950 → putih. Satu `h1` hanya di hero.

| # | Blok | Latar | Layout desktop | Layout mobile | Tujuan |
|---|---|---|---|---|---|
| 1 | Topbar | navy-950 | Satu baris, dua sisi | Disembunyikan (ada di StickyMobileBar) | Jalur darurat langsung |
| 2 | Navbar | putih | Logo / 5 link / CTA | Logo / menu | Orientasi |
| 3 | Hero | navy-950 + foto + overlay | 2 kolom: teks 55%, form 40% | Teks → bukti → form, bertumpuk | Konversi utama |
| 4 | Trust bar | putih | 4 angka mono sebaris + strip 6 sektor di bawah | Grid 2x2 + strip scroll | Bukti angka |
| 5 | Layanan | ice-50 | 3 `service-card` sejajar | Bertumpuk | Apa yang dijual |
| 6 | Pengaplikasian | putih | Grid 3x2 `application-card` | Bertumpuk, atau 2 kolom di tablet | Cara dipakai di industri |
| 7 | Kalkulator | ice-50 | 2 kolom: form kiri, hasil kanan | Form lalu hasil | Konversi sekunder |
| 8 | Alur kerja | navy-950 | 6 `step-card` horizontal bergaris penghubung | Timeline vertikal | Transparansi proses |
| 9 | Portofolio | putih | 3 `project-card` + tautan semua | Bertumpuk | Bukti kerja |
| 10 | Testimoni | ice-50 | Baris scroll-snap 3 tampil | 1,2 tampil | Kepercayaan sosial |
| 11 | FAQ | putih | 2 kolom: judul kiri, accordion kanan, 6 pertanyaan | Satu kolom | Hilangkan keraguan |
| 12 | CTA penutup + kontak | navy-950 | 2 kolom: ajakan kiri, `contact-card` kanan | Bertumpuk | Konversi akhir |
| 13 | Footer | navy-950 | 4 kolom | Bertumpuk | Navigasi akhir |

Catatan kompleksitas: 13 blok adalah batas atas. Jika terasa padat saat review, buang blok 11 (FAQ) lebih dulu, lalu gabung blok 9 ke halaman terpisah. **Jangan menambah blok baru tanpa membuang satu.**

### 4.1 Hero (detail)

| Elemen | Spesifikasi |
|---|---|
| Latar | `ImagePlaceholder` penuh + gradasi `navy-950` 90% kiri → `navy-900` 55% kanan. Overlay di bawah setiap teks minimal 75%, diuji dengan foto paling terang. Tinggi min 640px desktop, di mobile mengikuti isi |
| Eyebrow | "KONTRAKTOR COLD ROOM MEDAN", `eyebrow`, orange-500 |
| H1 | `display`, putih, maksimal 8 kata, 2 sampai 3 baris |
| Sub | `body-lg`, slate-300, maksimal 2 baris: apa (bangun, service, sparepart) + area (Sumatera Utara dan Aceh) |
| CTA | `on-dark` "Hitung Estimasi Ruang" (menuju `#kalkulator`) + tautan "Lihat Portofolio". **Tombol `primary` di hero hanya satu: submit form.** Di mobile, `primary` sudah ada di StickyMobileBar. Di bawahnya baris kecil telepon service |
| Bukti | Dua `stat-card` di atas form: bg `navy-950` 90% **solid, tanpa blur**, border putih/12%, angka putih mono. Versi glass 60% dibuang karena gagal kontras di atas foto terang (lihat 2.2) |
| Form card | Putih, radius `lg`, `raised`, padding 28px. Judul "Minta Penawaran" `h3`. 4 field: Nama*, Perusahaan, No. WhatsApp*, Jenis ruang (select: Chiller, Cold Storage, Blast Freezer, Belum tahu). Submit `primary` penuh |
| Di mobile | Form card turun di bawah CTA, tetap di dalam hero, tanpa sticky form |

Ini adaptasi langsung dari Conoz: form menempel di hero, angka bukti di atasnya, CTA ganda. Bedanya: label terlihat, jenis ruang ditambahkan untuk menyaring lead (kendala K2, K3 di Company Profile), tombol bukan pill, teks tombol navy.

### 4.2 Kalkulator (detail UI)

| Elemen | Spesifikasi |
|---|---|
| Input | Panjang, lebar, tinggi (m), jenis ruang, jenis produk. Satuan sebagai sufiks di dalam field |
| Hasil | Kartu `ice-100` dengan `stat`: volume (m³), suhu target (°C), kapasitas kasar (ton), semuanya mono. Di bawahnya disclaimer `caption` "Estimasi awal, bukan penawaran" |
| CTA hasil | `primary` "Kirim hasil ini via WhatsApp" yang membawa angka ke pesan WA |
| State | Awal: hasil menampilkan "—" dan petunjuk. Error: pesan per field. Angka mengubah hasil langsung tanpa tombol hitung ulang |

### 4.3 Alur kerja (detail)

Enam langkah, urutan tetap: **Konsultasi → Survey Lokasi → Desain & Penawaran → Pengadaan & Instalasi → Uji Suhu & Serah Terima → Service Berkala.** Tiap langkah menampilkan estimasi durasi (chip mono) dan keluaran yang diterima klien. Garis penghubung 2px navy-700, titik nomor lingkaran 40px bg orange-500 dengan angka navy-900 (satu-satunya pemakaian oranye di blok ini).

## 5. Halaman Lain (pola, bukan blok baru)

| Halaman | Struktur ringkas | Komponen kunci |
|---|---|---|
| `/layanan/[slug]` | Page header (navy-950, breadcrumb, H1) → ringkasan + CTA → tabel "yang termasuk" → alur singkat → proyek terkait → FAQ layanan → CTA | `page-header`, tabel, `project-card` |
| `/spesifikasi` | Page header → tabel 3 kolom jenis ruang → catatan material panel → CTA | Tabel spesifikasi 3.5 |
| `/portofolio` | Filter chip sektor → grid `project-card` → CTA | Filter berupa chip, tanpa JS berat |
| `/portofolio/[slug]` | Hero proyek → ringkasan spesifikasi (chip mono) → tantangan/solusi → hasil → testimoni terkait | `testimonial-card` |
| `/tentang` | Cerita singkat → angka → tim (kartu foto) → nilai kerja | `stat-card` |
| `/kontak` | Dua jalur: Proyek Baru (form) dan Service/Sparepart (WA langsung), peta placeholder, jam | `contact-card`, form 3.2 |
| `/404` | Pesan singkat + 3 tautan | `link` |

`page-header`: navy-950, padding 64px, breadcrumb `small` slate-300, H1 `display` versi kecil (`h2` ukuran desktop 40), tidak ada form.

## 6. Rencana Gambar

| Slot | Rasio | Isi yang dicari | Status |
|---|---|---|---|
| Hero | 16:9, min 2000px | Teknisi berAPD (helm, rompi) di depan pintu cold room, nada dingin | Placeholder |
| Layanan x3 | 4:5 | Instalasi panel, teknisi service, sparepart (kompresor/kondensing) | Placeholder |
| Pengaplikasian x6 | 4:3 | Interior ruang beku dengan rak/palet per sektor | Placeholder |
| Proyek x3 | 16:10 | Hasil instalasi, panel suhu, unit kondensing | Placeholder |
| Tentang | 4:3 | Tim di lokasi kerja | Placeholder |
| Tim x4 | 1:1 | Potret setengah badan dengan APD | Placeholder |

Perlakuan saat foto asli masuk: tone dingin (sedikit biru), kontras sedang, wajah terlihat, tanpa filter berat. Foto hero diberi overlay navy sesuai 4.1. Nama berkas: `hero-teknisi-01.jpg`, `proyek-{slug}-01.jpg`.

## 7. Aksesibilitas dan Responsif (wajib lulus)

| Cek | Standar |
|---|---|
| Kontras teks | ≥ 4,5:1 sesuai tabel 2.2 |
| Fokus keyboard | Terlihat di semua elemen interaktif, bukan oranye |
| Struktur | Satu `h1`, heading berurutan, landmark `header/main/footer/nav` |
| Gambar | Semua ber-`alt` bermakna, dekoratif `alt=""` |
| Form | Semua input ber-`label`, error terhubung `aria-describedby` |
| Area sentuh | ≥ 44px |
| Mobile 360px | Tidak ada scroll horizontal, tombol tidak terpotong, sticky bar tidak menutup konten |
| Gerak | Menghormati `prefers-reduced-motion` |
| Bahasa | `<html lang="id">` |
| Viewport | `width=device-width, initial-scale=1, viewport-fit=cover`. Zoom tidak dimatikan |
| Skip link | "Lewati ke konten utama" sebagai elemen fokus pertama |
| Anchor | Target tautan dalam halaman (`#kalkulator`, `#form-hero`) punya `scroll-margin-top` ≥ 96px agar tidak tertutup navbar sticky. Navbar dan StickyMobileBar tidak boleh menutup elemen yang sedang fokus |
| Gambar | Hero: `loading="eager"`, `fetchpriority="high"`, lebar dan tinggi eksplisit. Gambar lain `loading="lazy"`. Format WebP/AVIF lewat `astro:assets`. Semua gambar dan `ImagePlaceholder` punya rasio tetap |
| Font | `font-display: swap`. Plus Jakarta Sans satu berkas variable, IBM Plex Mono hanya bobot 500 dan 600. Fallback `system-ui` |
| Performa | CLS < 0.1, tanpa `backdrop-filter`, hanya `transform` dan `opacity` yang dianimasikan |

## 8. Aturan untuk Antigravity

| Lakukan | Jangan |
|---|---|
| Baca `design.md` bagian terkait sebelum membuat komponen | Mengarang warna, ukuran, atau radius di luar token |
| Memakai alias semantik (`bg-primary`, `text-on-accent`, `bg-bg-subtle`) | Memakai skala mentah (`bg-navy-900`, `text-white` di atas oranye) atau kelas warna bawaan Tailwind |
| Kerjakan **satu sesi = satu kelompok blok** | Meminta seluruh website dalam satu room |
| Pakai `ImagePlaceholder` untuk setiap foto | Meng-generate atau mengunduh foto |
| Teks di atas oranye = navy | Teks putih di atas oranye, atau fokus oranye |
| Tandai data dummy dengan `badge-dummy` dan flag `isDummy` | Memakai nama perusahaan, merek, atau sertifikasi nyata |
| Laporkan tabel: token yang dipakai, komponen yang dibuat, hal yang tidak bisa dipenuhi | Menambah dependency atau efek di luar dokumen tanpa menyebut alasan |
| Menjaga bahasa Indonesia formal-ringan | Memakai bahasa Inggris untuk label UI |

## 9. Checklist Review Per Sesi

- [ ] Hanya token dari 2.x yang dipakai (cari hex/px liar di kode)
- [ ] Tombol oranye berteks navy
- [ ] Setiap input punya label terlihat
- [ ] 360px bersih
- [ ] CTA konsultasi terlihat tanpa scroll
- [ ] Tidak ada foto generate, semua `ImagePlaceholder`
- [ ] Data dummy bertanda
- [ ] Tidak ada blok di luar tabel 4
- [ ] Komponen memakai alias semantik, bukan skala mentah
- [ ] Tidak ada target sentuh di bawah 44px
- [ ] Maksimal 3 elemen oranye di layar pertama desktop
- [ ] Lighthouse mobile: CLS < 0.1
- [ ] Skip link, `lang="id"`, dan `aria-label` pada tombol ikon ada

## 10. Riwayat Revisi

| Versi | Tanggal | Perubahan | Dasar |
|---|---|---|---|
| draft-v1 | 2026-11-21 | Dokumen pertama | Referensi Conoz, preferensi, Anchor |
| draft-v2 | 2026-11-22 | Alias semantik dan reset palet Tailwind; kartu statistik solid (glass gagal kontras); anggaran oranye; target sentuh 44px; Topbar disembunyikan di mobile; accordion tanpa animasi tinggi; fade-up ditunda; perilaku form; aksesibilitas carousel; performa gambar dan font; format angka id-ID; tipografi fluid | Review memakai tabel prioritas dan aturan di SKILL.md ui-ux-pro-max. **Bukan hasil pencarian database skill** (skrip dan data tidak tersedia di sesi review), dan hitungan kontras dijalankan sendiri |

## Related
[[PRD - Arktika Cold Storage]] · [[Reference - Conoz UI Extraction]] · [[Anchor - Arktika Cold Storage]] · [[Company Profile - Arktika Solusi Pendingin]]
