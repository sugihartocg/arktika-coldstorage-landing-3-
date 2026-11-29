---
project: Arktika Cold Storage
type: sitemap
status: draft
source: PRD draft-v2 + Design.md draft-v3
tags:
  - vibecoding
  - sitemap
  - studycase
updated: 2026-11-29
---
# SITEMAP - Arktika Cold Storage
Goal: Lead ke WhatsApp. Pembeli proyek mengirim form hero atau hasil kalkulator ke WA Sales, pengelola fasilitas menghubungi Service Darurat.
Flow: Hero (form) → Proof → Layanan → Pengaplikasian → Kalkulator → Alur Kerja → Portofolio → Testimoni → FAQ → Penutup + Kontak

## Section 1 - Topbar
Usecase singkat: Untuk pengelola fasilitas yang unit pendinginnya bermasalah dan butuh jalur cepat tanpa mencari di halaman. Ada di desktop; di mobile fungsinya diambil StickyMobileBar.
CTA: "Service Darurat" → telepon atau WA Service
Dilarang: Tampil di mobile. Pengumuman atau promo tanpa isi. Lebih dari satu tombol darurat. Nomor selain Service Darurat dan WA Sales.

## Section 2 - Navbar
Usecase singkat: Untuk semua pengunjung yang perlu orientasi dan jalan pintas ke konsultasi dari titik mana pun di halaman. Sticky agar CTA selalu terjangkau.
CTA: "Konsultasi" → di beranda scroll ke form hero (`#form-hero`), di halaman lain menuju `/kontak`
Dilarang: Lebih dari 5 link. Dropdown atau mega-menu. Tombol CTA kedua. Label berbahasa Inggris.

## Section 3 - Hero
Usecase singkat: Untuk pembeli proyek B2B yang baru datang dan harus paham dalam 5 detik bahwa ini kontraktor cold room di Medan (bangun, service, sparepart). Form ada di sini supaya kontak hanya satu langkah.
CTA: "Konsultasi via WhatsApp" (submit form) → WhatsApp WA Sales dengan pesan terisi (nama, perusahaan, jenis ruang)
Dilarang: Hero rata tengah. Hero tanpa form. Lebih dari satu tombol utama. H1 lebih dari 8 kata. Label form yang hanya berupa placeholder. Kartu statistik berefek kaca atau blur. Foto hasil generate.

## Section 4 - Proof Bar
Usecase singkat: Untuk pembeli yang ingin bukti cepat sebelum membaca apa pun: tahun beroperasi, ruang terpasang, teknisi, kecepatan respon. Bukti tampil sebelum penjelasan layanan.
CTA: Tidak ada tombol sendiri (section ini statis menurut design.md). Jalur konversinya tetap Navbar "Konsultasi" di desktop dan StickyMobileBar "WA Sales" di mobile.
Dilarang: Logo, merek, atau sertifikasi nyata. Angka tanpa satuan atau tidak relevan dengan cold room. Carousel logo. Angka atau wordmark tanpa penanda "CONTOH".

## Section 5 - Layanan
Usecase singkat: Untuk pembeli yang perlu tahu persis apa yang dijual, dan untuk pencari sparepart atau service yang harus menemukan jalurnya sendiri. Tiga lini layanan, satu kartu per lini.
CTA: "Lihat selengkapnya" per kartu → `/layanan/[slug]` (instalasi, service, sparepart)
Dilarang: Lebih dari 3 kartu. Satu kartu diberi penekanan khusus dibanding yang lain. Deskripsi lebih dari 2 baris. Harga atau tarif.

## Section 6 - Pengaplikasian
Usecase singkat: Untuk pembeli dari sektor tertentu (distributor beku, pabrik, hotel/resto, retail, logistik) yang bertanya "cold room ini dipakai bagaimana di bisnis saya". Menjawab keraguan dengan contoh nyata per sektor.
CTA: "Hitung estimasi ruang" (tautan) → kalkulator (`#kalkulator`)
Dilarang: Lebih dari 6 kartu. Kartu tanpa suhu dan cara pakai. Foto stok generik tanpa konteks cold chain. Sektor yang tidak relevan dengan target pembeli.

## Section 7 - Kalkulator
Usecase singkat: Untuk pembeli yang sudah tertarik dan ingin angka awal sebelum bicara dengan sales. Alat bantu, bukan titik konversi: mengubah ukuran ruang menjadi volume, suhu target, dan kapasitas kasar, dengan opsi mengirim hasilnya ke WhatsApp.
CTA: "Kirim hasil ini via WhatsApp" (tombol sekunder) → WhatsApp WA Sales dengan angka hasil terisi
Dilarang: Tombol hitung ulang (hasil berubah langsung). Hasil tanpa disclaimer "estimasi awal, bukan penawaran". Angka tanpa satuan. Harga atau biaya. Faktor kapasitas tanpa catatan asumsi.

## Section 8 - Alur Kerja
Usecase singkat: Untuk pembeli B2B yang takut proyek berantakan dan ingin melihat proses dari konsultasi sampai service berkala. Transparansi langkah, durasi, dan apa yang diterima klien.
CTA: "Mulai dari konsultasi" (tautan) → form di hero (`#form-hero`)
Dilarang: Langkah di luar enam yang sudah ditetapkan atau urutan yang diubah. Langkah tanpa durasi dan keluaran. Jargon teknis tanpa penjelasan.

## Section 9 - Portofolio
Usecase singkat: Untuk pembeli yang butuh bukti kerja nyata sebelum percaya, dalam bentuk proyek dengan spesifikasi terukur. Tiga proyek contoh di beranda, sisanya di halaman portofolio.
CTA: "Lihat semua proyek" → `/portofolio` (kartu individual → `/portofolio/[slug]`)
Dilarang: Lebih dari 3 proyek di beranda. Proyek tanpa spesifikasi (m³, °C, durasi). Nama klien atau lokasi nyata. Foto hasil generate.

## Section 10 - Testimoni
Usecase singkat: Untuk pembeli yang mencari validasi dari perusahaan sejenis. Kutipan dibuat bermakna lewat hasil terukur, dari berbagai sektor.
CTA: "Lihat proyek terkait" → `/portofolio/[slug]` dari proyek yang disebut testimoni
Dilarang: Auto-play. Kutipan tanpa hasil terukur. Kartu tanpa penanda "CONTOH". Perusahaan atau merek nyata. Kurang dari 4 sektor dalam 6 kartu.

## Section 11 - FAQ
Usecase singkat: Untuk pembeli yang masih ragu soal hal praktis (durasi, suhu, garansi, jangkauan survey, biaya, material panel). Menyingkirkan keberatan terakhir sebelum ajakan penutup.
CTA: "Belum terjawab? Hubungi kami" (tautan) → penutup dan kontak (`#kontak`)
Dilarang: Pertanyaan generik atau definisi ("Apa itu cold storage?"). Pertanyaan ganda. Lebih dari 6 pertanyaan. Lebih dari satu jawaban terbuka sekaligus. Animasi tinggi.

## Section 12 - Penutup + Kontak
Usecase singkat: Untuk pengunjung yang sudah membaca sampai bawah dan siap menghubungi. Titik konversi kedua dengan semua jalur kontak: WA Sales, WA Service, telepon, alamat, jam.
CTA: "Hubungi WA Sales" → WhatsApp WA Sales
Dilarang: Form kedua. Lebih dari satu tombol utama. Promo atau diskon. Nomor yang berbeda dari data situs.

## Section 13 - Footer
Usecase singkat: Untuk pengunjung yang mencari navigasi akhir atau jalur kontak setelah menggulir habis. Tidak membawa pesan penjualan baru.
CTA: Nomor WA Sales dan WA Service (tautan) → WhatsApp atau telepon
Dilarang: Ikon sosial tanpa akun nyata. Blok ajakan baru. Klaim sertifikasi. Menghapus catatan "Website studycase. Seluruh data fiktif."
