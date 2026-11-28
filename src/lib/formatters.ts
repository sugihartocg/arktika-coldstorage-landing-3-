/**
 * Format angka ke format Indonesia: titik ribuan, koma desimal.
 * Contoh: 1250.5 → "1.250,5"
 */
export function formatAngka(n: number): string {
  return new Intl.NumberFormat('id-ID').format(n);
}
