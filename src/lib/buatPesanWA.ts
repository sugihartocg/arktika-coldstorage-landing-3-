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

const WA_NOMOR_TUJUAN = '6281200000123';

/**
 * Normalisasi nomor WhatsApp ke format internasional 628...
 * Menerima: 08..., +62..., 62...
 */
export function normalisasiWA(input: string): string {
  const bersih = input.replace(/[\s\-().+]/g, '');

  // Pastikan hanya digit yang tersisa setelah replace
  if (!/^\d+$/.test(bersih) || bersih.length < 9) {
    throw new Error(`Nomor WhatsApp tidak valid: ${input}`);
  }

  if (/^08/.test(bersih)) return '62' + bersih.slice(1);
  if (/^62/.test(bersih)) return bersih;

  throw new Error(`Nomor WhatsApp tidak valid: ${input}`);
}

/**
 * Buat pesan WhatsApp dan return URL wa.me lengkap.
 */
export function buatPesanWA(params: PesanWAParams): HasilBuatPesan {
  const nomor = normalisasiWA(params.wa);

  const lines: string[] = [
    'Halo Arktika, saya ingin konsultasi kebutuhan cold storage.',
    '',
    `Nama: ${params.nama}`,
  ];

  if (params.perusahaan?.trim()) {
    lines.push(`Perusahaan: ${params.perusahaan.trim()}`);
  }

  lines.push(`Jenis ruang: ${params.jenisRuang}`);
  lines.push('');
  lines.push('Mohon informasi lebih lanjut. Terima kasih.');

  const pesan = lines.join('\n');
  const url = `https://wa.me/${WA_NOMOR_TUJUAN}?text=${encodeURIComponent(pesan)}`;

  return { url, pesan };
}
