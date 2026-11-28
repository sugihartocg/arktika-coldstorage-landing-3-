import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { normalisasiWA, buatPesanWA } from '../src/lib/buatPesanWA.ts';

// ─── normalisasiWA ─────────────────────────────────────────────────────────

describe('normalisasiWA', () => {
  test('08xx → 628xx', () => {
    assert.equal(normalisasiWA('081234567890'), '6281234567890');
  });

  test('08xx dengan spasi dan tanda hubung', () => {
    assert.equal(normalisasiWA('0812-3456-7890'), '6281234567890');
  });

  test('08xx dengan spasi', () => {
    assert.equal(normalisasiWA('0812 3456 7890'), '6281234567890');
  });

  test('+62xx → 62xx (strip plus)', () => {
    assert.equal(normalisasiWA('+6281234567890'), '6281234567890');
  });

  test('+62xx dengan spasi', () => {
    assert.equal(normalisasiWA('+62 812 3456 7890'), '6281234567890');
  });

  test('62xx → tetap 62xx', () => {
    assert.equal(normalisasiWA('6281234567890'), '6281234567890');
  });

  test('nomor berisi huruf → throw', () => {
    assert.throws(
      () => normalisasiWA('0812-XXXX-7890'),
      /tidak valid/
    );
  });

  test('nomor kosong → throw', () => {
    assert.throws(
      () => normalisasiWA(''),
      /tidak valid/
    );
  });

  test('nomor terlalu pendek → throw', () => {
    assert.throws(
      () => normalisasiWA('0812'),
      /tidak valid/
    );
  });
});

// ─── buatPesanWA ───────────────────────────────────────────────────────────

describe('buatPesanWA', () => {
  const params = {
    nama: 'Budi Santoso',
    perusahaan: 'CV Maju Jaya',
    wa: '081234567890',
    jenisRuang: 'Chiller (0–5°C)',
  };

  test('hasil mengandung nama pengirim', () => {
    const { pesan } = buatPesanWA(params);
    assert.ok(pesan.includes('Budi Santoso'), `Pesan: ${pesan}`);
  });

  test('hasil mengandung perusahaan jika diisi', () => {
    const { pesan } = buatPesanWA(params);
    assert.ok(pesan.includes('CV Maju Jaya'), `Pesan: ${pesan}`);
  });

  test('hasil mengandung jenis ruang', () => {
    const { pesan } = buatPesanWA(params);
    assert.ok(pesan.includes('Chiller'), `Pesan: ${pesan}`);
  });

  test('perusahaan tidak muncul jika tidak diisi', () => {
    const tanpaPerusahaan = { ...params, perusahaan: '' };
    const { pesan } = buatPesanWA(tanpaPerusahaan);
    assert.ok(!pesan.includes('Perusahaan:'), `Pesan tidak seharusnya berisi Perusahaan: ${pesan}`);
  });

  test('URL dimulai dengan https://wa.me/', () => {
    const { url } = buatPesanWA(params);
    assert.ok(url.startsWith('https://wa.me/'), `URL: ${url}`);
  });

  test('URL mengandung nomor tujuan yang benar', () => {
    const { url } = buatPesanWA(params);
    assert.ok(url.includes('6281200000123'), `URL: ${url}`);
  });

  test('URL mengandung newline encoded (%0A)', () => {
    const { url } = buatPesanWA(params);
    assert.ok(url.includes('%0A'), `URL tidak mengandung %0A: ${url}`);
  });

  test('URL tidak mengandung spasi mentah', () => {
    const { url } = buatPesanWA(params);
    assert.ok(!url.includes(' '), `URL masih mengandung spasi: ${url}`);
  });
});
