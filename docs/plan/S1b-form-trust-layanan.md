# S1b: Logic WA, Form Hero, Trust Bar & Layanan

**Scope:** Fase V1 — Sesi 1b  
**Tujuan:** Mengaktifkan form hero dengan logika WhatsApp (validasi klien + buka `wa.me`), membangun `src/lib/buatPesanWA.ts` beserta unit test native, lalu membangun Blok 4 (Trust Bar) dan Blok 5 (Layanan x3).  
**Prasyarat:** S1a **harus selesai dan lolos gate**-nya sebelum sesi ini dimulai.  
**Prasyarat Bacaan:**
- [AGENTS.md](../../AGENTS.md)
- [docs/Design.md](../Design.md) — §3.1 (tombol), §3.2 (form), §3.4 (chip/badge), §4 (blok 4 & 5)
- [docs/plan/STATUS.md](STATUS.md)
- [docs/PRD.md](../PRD.md) — §5.2 (fitur form WA), §5.3 (aturan format angka WA)

---

## Batasan & Aturan Khusus Sesi S1b

1. **Logic di `src/lib/`, UI di komponen:** `buatPesanWA.ts` tidak boleh mengandung elemen DOM. Komponen memanggil fungsi dari lib, bukan sebaliknya.
2. **Validasi form:**
   - Waktu validasi: saat field kehilangan fokus (blur) **dan** saat submit — bukan tiap ketikan.
   - Setelah error muncul, validasi ulang tiap ketikan sampai valid.
   - Error: border `danger`, teks `small` `danger` di bawah field + `Icon name="alert-circle"`. Jangan hanya pakai warna.
   - Fokus pindah ke field error pertama saat submit gagal.
3. **Nomor WA:** Terima `08...`, `+62...`, `62...`. Normalisasi ke `628...` sebelum masuk URL.
4. **Pesan WA:** Multi-baris, di-encode dengan `encodeURIComponent`. Sertakan nama, perusahaan (jika diisi), jenis ruang.
5. **State tombol submit:**
   - Saat submit valid: label berubah "Membuka WhatsApp…" (disabled ±1,5 detik), lalu buka `wa.me`.
   - Setelah ±1,5 detik: tampilkan tautan cadangan "WhatsApp tidak terbuka? Klik di sini" di area `aria-live="polite"`.
6. **Blok Layanan:** 3 kartu layanan (Instalasi, Service, Sparepart). Data dari `src/data/layanan.json`.
7. **Blok Trust Bar:** 4 angka statistik (mono) + strip 6 sektor placeholder. Data dari `src/data/site.json` (trustAngka) dan data inline. Semua angka dengan `isDummy: true` + `Badge variant="dummy"`.
8. **Dependensi baru:** Tidak ada. Gunakan `node:test` bawaan Node.js untuk unit test.
9. **Script jalankan test:**
   ```bash
   node --experimental-strip-types --test tests/buatPesanWA.test.ts
   ```
   Test **harus lulus** sebelum sesi dinyatakan selesai.

---

## Rincian File yang Dibuat / Dimodifikasi

### Logic & Test
- `[NEW]` `src/lib/buatPesanWA.ts` — Dua fungsi yang diekspor:
  - `normalisasiWA(input: string): string` — Normalisasi nomor WA ke format `628...`.
  - `buatPesanWA(params: PesanWAParams): string` — Buat teks pesan + return `wa.me` URL lengkap.
- `[NEW]` `src/lib/formatters.ts` — Fungsi `formatAngka(n: number): string` (format Indonesia: titik ribuan, koma desimal via `Intl.NumberFormat('id-ID')`).
- `[NEW]` `tests/buatPesanWA.test.ts` — Unit test menggunakan `node:test`:
  - Normalisasi: input `08...` → `628...`, input `+62...` → `628...`, input `62...` → `628...`.
  - Input tidak valid (huruf, kosong) → throw error atau return kosong.
  - Pesan WA: mengandung nama, jenis ruang, format `wa.me` yang benar.
  - URL: `encodeURIComponent` aktif (tidak ada spasi mentah di URL).

### Data (`src/data/`)
- `[MODIFY]` `src/data/site.json` — Tambah field `trustAngka`:
  ```json
  "trustAngka": [
    {"nilai": "12+", "label": "Tahun beroperasi", "isDummy": true},
    {"nilai": "150+", "label": "Unit terpasang", "isDummy": true},
    {"nilai": "24", "label": "Teknisi berpengalaman", "isDummy": true},
    {"nilai": "<2j", "label": "Target respons service", "isDummy": true}
  ]
  ```
- `[NEW]` `src/data/layanan.json` — Array 3 layanan:
  ```json
  [
    {
      "slug": "instalasi",
      "nama": "Instalasi Cold Room",
      "deskripsi": "Pembangunan ruang pendingin baru dari nol: survey, desain, pengadaan panel, instalasi mekanikal-elektrikal, dan uji suhu.",
      "iconName": "snowflake",
      "highlight": ["Chiller 0–5°C", "Cold Storage −18 s/d −25°C", "Blast Freezer −30 s/d −40°C"],
      "isDummy": true
    },
    {
      "slug": "service",
      "nama": "Service & Maintenance",
      "deskripsi": "Perawatan berkala, perbaikan darurat 24 jam, dan kontrak maintenance untuk menjaga suhu tetap stabil sepanjang tahun.",
      "iconName": "wrench",
      "highlight": ["Service darurat 24 jam", "Preventif bulanan", "Garansi pengerjaan"],
      "isDummy": true
    },
    {
      "slug": "sparepart",
      "nama": "Suku Cadang",
      "deskripsi": "Penyediaan dan penggantian komponen: kompresor, kondensing unit, evaporator, panel PU, dan aksesori sistem pendingin.",
      "iconName": "wrench",
      "highlight": ["Kompresor & kondensing", "Panel PU & insulasi", "Aksesori sistem"],
      "isDummy": true
    }
  ]
  ```

### Komponen Molecules (`src/components/molecules/`)
- `[NEW]` `ServiceCard.astro`  
  Props: `service: LayananItem` (interface dari `layanan.json`).  
  Struktur: `ImagePlaceholder aspect="4:5"` atas → ikon dalam wadah `ice-100` → `h3` judul → 2 baris deskripsi (`small` 2 baris max) → highlight chips → tautan `link` "Pelajari selengkapnya".  
  Seluruh kartu dapat diklik (`<a>` wrapping atau `onclick`). Hover: naik 2px + `shadow-raised` (200ms ease-out).

### Komponen Organisms (`src/components/organisms/`)
- `[MODIFY]` `HeroSection.astro` — Aktifkan form dengan:
  - Atribut `id` dan `name` pada semua field.
  - `novalidate` di `<form>` (validasi kita yang urus sendiri via JS).
  - `<script>` di bawah komponen: import `buatPesanWA`, handle submit, validasi blur, pesan error, state tombol, `aria-live`.
- `[NEW]` `TrustBarSection.astro`  
  Struktur: 4 angka mono dalam grid 4 kolom (2×2 di mobile) + strip 6 logo/sektor placeholder.  
  Logo sektor: teks abu-abu `slate-300` 15px uppercase minimal, label bawah `caption`. Contoh sektor: Horeka, Distribusi, Retail, Farmasi, Logistik, Industri Makanan.
- `[NEW]` `LayananSection.astro`  
  3 `<ServiceCard>` dalam grid `grid-cols-1 md:grid-cols-3`. Background section: `bg-bg-subtle`.

### Halaman
- `[MODIFY]` `src/pages/index.astro` — Tambah `<TrustBarSection />` dan `<LayananSection id="layanan" />` setelah `<HeroSection />`.

---

## Langkah-Langkah Pengerjaan

### Langkah 1: Tulis `src/lib/buatPesanWA.ts`

```typescript
export interface PesanWAParams {
  nama: string;
  perusahaan?: string;
  wa: string;
  jenisRuang: string;
}

export interface HasilBuatPesan {
  url: string;
  pesan: string;
}

const WA_NOMOR_TUJUAN = '6281200000123'; // dari site.json idealnya

export function normalisasiWA(input: string): string {
  const bersih = input.replace(/[\s\-().]/g, '');
  if (/^08/.test(bersih)) return '62' + bersih.slice(1);
  if (/^\+62/.test(bersih)) return bersih.slice(1);
  if (/^62/.test(bersih)) return bersih;
  throw new Error(`Nomor WhatsApp tidak valid: ${input}`);
}

export function buatPesanWA(params: PesanWAParams): HasilBuatPesan {
  const nomor = normalisasiWA(params.wa);
  const lines: string[] = [
    'Halo Arktika, saya ingin konsultasi kebutuhan cold storage.',
    '',
    `Nama: ${params.nama}`,
  ];
  if (params.perusahaan?.trim()) lines.push(`Perusahaan: ${params.perusahaan.trim()}`);
  lines.push(`Jenis ruang: ${params.jenisRuang}`);
  lines.push('');
  lines.push('Mohon informasi lebih lanjut. Terima kasih.');

  const pesan = lines.join('\n');
  const url = `https://wa.me/${WA_NOMOR_TUJUAN}?text=${encodeURIComponent(pesan)}`;
  return { url, pesan };
}
```

### Langkah 2: Tulis `tests/buatPesanWA.test.ts`

Gunakan `node:test` dan `node:assert`:
- Test normalisasi: `08xx` → `628xx`, `+62xx` → `62xx`, `62xx` → tetap.
- Test input invalid: nomor berisi huruf → throw.
- Test pesan: mengandung nama, jenis ruang.
- Test URL: dimulai dengan `https://wa.me/`, mengandung `%0A` (newline encoded).

Jalankan dan pastikan **semua test hijau**.

### Langkah 3: Aktifkan form di `HeroSection.astro`

Tambahkan `<script>` di bawah template:
```javascript
// Validasi dan submit form hero
const form = document.getElementById('form-hero');
const submitBtn = document.getElementById('btn-submit-hero');
const statusArea = document.getElementById('form-status');

// Fungsi validasi per field
// Fungsi tampil/hapus error
// Listener blur pada setiap field
// Listener submit: validasi semua → buatPesanWA → update tombol → buka URL → timeout → tampil fallback link
```

Pastikan `aria-live="polite"` pada `#form-status`.

### Langkah 4: Buat `TrustBarSection.astro`

Grid 4 kolom desktop / 2 kolom mobile. Angka: `font-mono text-stat text-primary`. Label: `text-small text-text-muted`. Semua angka punya badge `dummy`.

Strip sektor di bawah: `flex flex-wrap justify-center gap-6`. Setiap sektor: nama dalam `Chip` abu-abu.

### Langkah 5: Buat `ServiceCard.astro` dan `LayananSection.astro`

Ikuti struktur kartu dari `Design.md` §3.3 (`service-card`). Komponen `ServiceCard` menerima satu item layanan.

`LayananSection` import data dari `layanan.json` dan render 3 kartu dalam grid.

### Langkah 6: Update `src/pages/index.astro`

Urutan blok:
```
<HeroSection />         <!-- Blok 3 -->
<TrustBarSection />     <!-- Blok 4 -->
<LayananSection id="layanan" />   <!-- Blok 5 -->
<!-- Placeholder anchor S2: #kalkulator, Blok 6–8 -->
<div id="kalkulator" class="scroll-anchor ..."></div>
<div id="kontak" class="scroll-anchor ..."></div>
```

---

## Gate & Kriteria Kelulusan S1b

1. **Test Lulus:**
   ```bash
   node --experimental-strip-types --test tests/buatPesanWA.test.ts
   ```
   Semua test hijau, tidak ada `skip` atau `todo`.

2. **Build Sukses:**
   ```bash
   npm run build
   ```
   Lolos tanpa error TypeScript atau Astro/Tailwind.

3. **Verifikasi Fungsi Form:**
   - Isi form dengan data valid → submit → WhatsApp terbuka dengan pesan terisi (nama, perusahaan, jenis ruang).
   - Nomor `08...` dan `+62...` keduanya berfungsi.
   - Tombol berubah "Membuka WhatsApp…" saat submit valid.
   - Tautan cadangan `wa.me` muncul setelah ±1,5 detik.

4. **Verifikasi Validasi Form:**
   - Submit form kosong → semua field wajib menampilkan error (border merah + teks `danger` + ikon).
   - Fokus pindah ke field error pertama.
   - Perbaiki satu field → error field itu hilang otomatis (re-validasi tiap ketikan setelah blur).

5. **Verifikasi Visual Trust Bar:**
   - 4 angka mono dengan badge "CONTOH" masing-masing.
   - Strip 6 sektor placeholder di bawah.

6. **Verifikasi Visual Layanan:**
   - 3 kartu layanan tampil sejajar di desktop, bertumpuk di mobile.
   - Kartu dapat diklik (cursor pointer, hover terangkat).

7. **Mobile 360px:**
   - Tidak ada overflow horizontal.
   - Form card tidak terpotong.
   - StickyMobileBar tidak menutup konten terbawah.

8. **Aksesibilitas:**
   - Semua field memiliki `<label>` eksplisit.
   - Pesan error terhubung via `aria-describedby`.
   - `aria-live="polite"` untuk status submit.
   - Tombol submit memiliki teks yang bermakna.

9. **Checklist `Design.md` §9:**
   - [ ] Hanya token dari Design.md §2 yang dipakai.
   - [ ] Tombol primary oranye berteks navy.
   - [ ] Setiap input punya label terlihat.
   - [ ] 360px bersih dari overflow.
   - [ ] CTA konsultasi terlihat tanpa scroll.
   - [ ] Tidak ada foto generate, semua `ImagePlaceholder`.
   - [ ] Data dummy bertanda badge.
   - [ ] Komponen memakai alias semantik.
   - [ ] Tidak ada target sentuh di bawah 44px.
   - [ ] Maks 3 elemen oranye di viewport pertama desktop.
