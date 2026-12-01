/**
 * Titik fokus foto: bagian foto yang harus tetap terlihat saat dipotong bingkai tema
 * (biasanya wajah). Disimpan menempel di path foto sebagai fragmen, mis.
 * "<id>/foto.webp#f=50-30" (x 50%, y 30%), jadi ikut ke mana pun foto itu dipakai
 * dan tidak perlu kolom baru. Fragmen tidak ikut terkirim saat browser mengambil file.
 *
 * Tampilan: src/app/focus.css membaca fragmen dari atribut src <img> dan memasang
 * object-position, sehingga semua tema langsung mengikuti tanpa diubah satu per satu.
 * Nilai dibulatkan ke kelipatan STEP supaya jumlah aturan CSS tetap sedikit.
 */
export const FOCUS_STEP = 10;

const RE = /#f=(\d{1,3})-(\d{1,3})$/;

export type Focus = { x: number; y: number };

/** Path tanpa fragmen fokus. */
export function stripFocus(path: string): string;
export function stripFocus(path: string | undefined | null): string | undefined;
export function stripFocus(path: string | undefined | null) {
  return path ? path.replace(RE, "") : undefined;
}

/** Fokus yang tersimpan, atau null (berarti tengah). */
export function getFocus(path: string | undefined | null): Focus | null {
  const m = path ? RE.exec(path) : null;
  return m ? { x: Math.min(100, +m[1]), y: Math.min(100, +m[2]) } : null;
}

const snap = (v: number) => Math.max(0, Math.min(100, Math.round(v / FOCUS_STEP) * FOCUS_STEP));

/** Pasang fokus ke path. Fokus tepat di tengah disimpan tanpa fragmen. */
export function withFocus(path: string, focus: Focus | null): string {
  const base = stripFocus(path);
  if (!focus) return base;
  const x = snap(focus.x);
  const y = snap(focus.y);
  return x === 50 && y === 50 ? base : `${base}#f=${x}-${y}`;
}
