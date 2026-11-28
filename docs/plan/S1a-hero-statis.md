# S1a: Hero Statis — Visual Desktop & Mobile 360px

**Scope:** Fase V1 — Sesi 1a  
**Tujuan:** Membangun markup dan visual Hero (Blok 3) sesuai spesifikasi `docs/Design.md` §4.1 dalam mode **statis tanpa logika form**. Form hero pada sesi ini hanya markup HTML dengan placeholder (non-fungsional), cukup untuk verifikasi komposisi visual di desktop dan mobile 360px sebelum logic WA ditambahkan di S1b.  
**Prasyarat Bacaan:**
- [AGENTS.md](../../AGENTS.md)
- [docs/Design.md](../Design.md) — terutama §4.1 (Hero detail), §2 (token), §3.1–3.4 (komponen)
- [docs/plan/STATUS.md](STATUS.md)

---

## Batasan & Aturan Khusus Sesi S1a

1. **Statis saja:** Tidak ada JavaScript reaktif, tidak ada logic validasi form, tidak ada event handler WA. Form hero dibuat dengan HTML murni dan input yang dapat di-tab (aksesibel), tetapi tombol submit belum fungsional.
2. **Hanya Blok 3 (Hero):** Jangan menyentuh Blok 4 (Trust Bar) atau Blok 5 (Layanan). Jika ada kebutuhan data yang reuse, buat `src/data/site.json` sebagai satu-satunya file data yang boleh dibuat di sesi ini.
3. **Komponen baru di sesi ini:**
   - `molecules/StatCard.astro` — kartu angka statistik di hero.
   - `molecules/FormField.astro` — label + input/select aksesibel.
   - `organisms/HeroSection.astro` — organism hero lengkap.
4. **Aturan kontras & warna:**
   - Teks di atas oranye **WAJIB navy-900** (alias `on-accent`).
   - Overlay hero **solid 90%** (`navy-950` / `bg-dark`), bukan `backdrop-filter`.
   - Angka di stat-card: **putih**, bukan oranye. Satu-satunya oranye di hero hanya tombol `primary` form submit.
5. **Anggaran oranye di viewport pertama desktop: maksimal 3 elemen.** Hitung dengan cermat: tombol submit form (`primary`) = 1, eyebrow jika dipakai = 1 lagi.
6. **Eyebrow wording:** Jika dipakai, ikuti aturan Hallmark: tanpa `tracking-widest`, gunakan `tracking-[0.08em]` token dari `Design.md` §2.3. Kata pendek dan deskriptif, bukan klaim.
7. **Tinggi minimum hero desktop:** `min-h-[640px]`.
8. **Layout 2 kolom:** Kolom kiri 55% konten teks + CTA, kolom kanan 40% form card dengan 2 stat-card di atasnya. Di mobile: tumpuk vertikal — teks → CTA → stat-cards (rata 2 kolom) → form card.
9. **Overflow 360px:** Periksa setiap elemen. Gunakan `overflow-x: clip` pada section jika terpaksa, bukan pada `html`/`body`.
10. **Peran tombol di hero:**
    - Tombol `primary` (oranye): **hanya submit form**. Satu per hero.
    - Tombol `on-dark` (transparan outline putih): "Hitung Estimasi Ruang" → `#kalkulator`.
    - Tautan `link` class `on-dark`-ish: "Lihat Portofolio".
    - StickyMobileBar sudah menyediakan `primary` di mobile, jadi tombol `primary` di hero mobile tidak diulang di luar form.

---

## Rincian File yang Dibuat / Dimodifikasi

### Data
- `[NEW]` `src/data/site.json` — Data situs: nama perusahaan, tagline, nomor WA Sales, nomor Service Darurat, alamat, area layanan, `indexable: false`.

### Komponen Molecules (`src/components/molecules/`)
- `[NEW]` `StatCard.astro`  
  Props: `value: string`, `label: string`, `isDummy?: boolean`.  
  Latar solid `navy-950` 90% opasitas, border `white/12%`, angka `stat` (mono) putih, label `small` `slate-300`, `badge-dummy` jika `isDummy`.
- `[NEW]` `FormField.astro`  
  Props: `id: string`, `label: string`, `type?: 'text' | 'tel' | 'select'`, `placeholder?: string`, `required?: boolean`, `options?: {value: string, label: string}[]`.  
  Label selalu terlihat di atas field. Input tinggi 48px, radius `md`, border `slate-300`. Select: tampilan sistem native atau custom minimalis.

### Komponen Organisms (`src/components/organisms/`)
- `[NEW]` `HeroSection.astro`  
  Organism hero lengkap. Menerima data dari `site.json` via prop atau import langsung.

### Halaman
- `[MODIFY]` `src/pages/index.astro` — Ganti dummy placeholder dengan `<HeroSection />` yang nyata.

---

## Langkah-Langkah Pengerjaan

### Langkah 1: Buat `src/data/site.json`
```json
{
  "nama": "PT Arktika Solusi Pendingin",
  "tagline": "Kontraktor cold storage terpercaya untuk industri Sumatera Utara dan Aceh",
  "waHref": "https://wa.me/6281200000123",
  "waSales": "0812-0000-0123",
  "waService": "0811-0000-0911",
  "waServiceHref": "https://wa.me/6281100000911",
  "teleponDarurat": "0811-0000-0911",
  "alamat": "Jl. Industri Pendingin No. 88, Medan Deli, Medan 20242",
  "areaLayanan": "Medan, Deli Serdang, Binjai, seluruh Sumatera Utara & Aceh",
  "jamKantor": "Senin–Sabtu, 08.00–17.00 WIB",
  "indexable": false,
  "isDummy": true
}
```

### Langkah 2: Buat `StatCard.astro`
- Props: `value: string`, `label: string`, `isDummy?: boolean`.
- Struktur: `<div>` dengan `bg-bg-dark` + `border-white/12` + `rounded-lg` + `p-4`.
- Angka: `<p class="font-mono text-stat ... text-text-on-dark">`.
- Label: `<p class="text-small text-text-muted-on-dark">`.
- Jika `isDummy`: tampilkan `<Badge variant="dummy" />` pojok kanan atas (posisi `absolute`).

### Langkah 3: Buat `FormField.astro`
- Semua tipe (text, tel, select) mengikuti spesifikasi `Design.md` §3.2.
- Atribut `autocomplete` wajib: `name` untuk field nama, `organization` untuk perusahaan, `tel` untuk WhatsApp.
- Placeholder hanya contoh format, bukan pengganti label.
- Error slot kosong di S1a (diisi S1b).

### Langkah 4: Buat `HeroSection.astro`

**Struktur HTML hero:**
```
<section id="hero" aria-label="Penawaran cold storage">
  <div class="relative min-h-[640px] ...">
    <!-- Latar: ImagePlaceholder penuh absolute -->
    <!-- Overlay gradient navy solid -->
    <div class="container 2-col">
      <!-- Kolom kiri -->
      <div>
        <!-- eyebrow (opsional, ikuti aturan Hallmark) -->
        <h1>Bangun Cold Room yang Tepat</h1>
        <p class="body-lg ...">...</p>
        <!-- CTA group -->
        <div>
          <Button variant="on-dark" href="#kalkulator">Hitung Estimasi Ruang</Button>
          <a class="link on-dark" href="#portofolio">Lihat Portofolio</a>
        </div>
        <!-- Baris telepon service kecil -->
        <p class="caption ...">Service darurat 24 jam: <a href="tel:...">0811-0000-0911</a></p>
      </div>

      <!-- Kolom kanan -->
      <div>
        <!-- 2 StatCard -->
        <div class="grid grid-cols-2 gap-3 mb-4">
          <StatCard value="12+" label="Tahun berpengalaman" :isDummy="true" />
          <StatCard value="150+" label="Unit terpasang" :isDummy="true" />
        </div>

        <!-- Form card -->
        <div class="bg-white rounded-lg shadow-raised p-7">
          <h2 class="h3 ...">Minta Penawaran</h2>
          <form>
            <FormField id="nama" label="Nama" required placeholder="Nama lengkap Anda" />
            <FormField id="perusahaan" label="Perusahaan" placeholder="Nama perusahaan (opsional)" />
            <FormField id="wa" label="No. WhatsApp" type="tel" required placeholder="0812 3456 7890" />
            <FormField id="jenis-ruang" label="Jenis Ruang" type="select"
              :options="[
                {value:'', label:'Pilih jenis ruang'},
                {value:'chiller', label:'Chiller (0–5°C)'},
                {value:'cold-storage', label:'Cold Storage (−18 s/d −25°C)'},
                {value:'blast-freezer', label:'Blast Freezer (−30 s/d −40°C)'},
                {value:'belum-tahu', label:'Belum tahu'},
              ]"
            />
            <Button variant="primary" type="submit" class="w-full mt-4" disabled>
              Konsultasi via WhatsApp
              <Icon name="message-circle" size={18} />
            </Button>
            <p class="caption text-text-muted text-center mt-2">
              Biasanya dibalas dalam 1–2 jam di hari kerja
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Catatan implementasi overlay:**
```css
/* Gunakan kelas Tailwind: */
.hero-overlay {
  background: linear-gradient(
    to right,
    rgb(var(--color-navy-950) / 0.90) 0%,
    rgb(var(--color-navy-950) / 0.70) 55%,
    rgb(var(--color-navy-900) / 0.55) 100%
  );
}
```
Karena Tailwind v4 belum mendukung arbitrary gradient stop dengan CSS var langsung, gunakan `style` inline pada div overlay, atau tulis class utility di `global.css`.

### Langkah 5: Update `src/pages/index.astro`
- Import dan pasang `<HeroSection />` menggantikan section dummy sebelumnya.
- Pertahankan placeholder section `#layanan`, `#kalkulator`, `#kontak` agar scroll anchor masih bisa diuji.

---

## Gate & Kriteria Kelulusan S1a

1. **Build Sukses:**
   ```bash
   npm run build
   ```
   Lolos tanpa error TypeScript atau bundling Astro/Tailwind.

2. **Verifikasi Visual Desktop (1280px):**
   - Hero tampil 2 kolom: teks kiri, form kanan.
   - Tombol submit berwarna oranye dengan teks navy (periksa kontras).
   - Tombol "Hitung Estimasi Ruang" outline transparan di atas latar gelap.
   - 2 stat-card di atas form card, berlatarkan `navy-950` solid.
   - Teks hero (H1 + sub) terbaca di atas overlay.
   - StickyMobileBar **tidak muncul** di desktop.

3. **Verifikasi Visual Mobile (360px):**
   - Teks hero → CTA → stat-cards (2 kolom) → form card, semua bertumpuk vertikal.
   - Form card tidak terpotong oleh viewport.
   - StickyMobileBar muncul dan tidak menutup form card terbawah (pastikan `pb-24 md:pb-0` di `main`).
   - **Tidak ada overflow horizontal**.

4. **Aksesibilitas Dasar:**
   - Tab order logis: skip-link → navbar → hero H1 → CTA buttons → form fields.
   - Semua field form memiliki `<label>` eksplisit dengan `for` yang cocok dengan `id` input.
   - Tombol submit memiliki `aria-label` jika hanya berisi ikon.

5. **Bukti Screenshot:**
   Ambil screenshot desktop 1280px dan mobile 360px untuk membuktikan komposisi hero visual berhasil.
