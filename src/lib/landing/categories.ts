import type { CatalogItem } from "@/lib/demos";

/** Kelompok tema nikah memakai bahasa sehari-hari. Setiap tema masuk tepat satu kelompok. */
export const WEDDING_CATEGORIES: { key: string; label: string; note: string; match: (t: CatalogItem) => boolean }[] = [
  { key: "adat", label: "Adat", note: "Ilustrasi dan pembuka khas daerah", match: (t) => t.withPhoto && t.category === "adat" },
  { key: "bunga", label: "Bunga", note: "Lukisan bunga yang bergerak lembut", match: (t) => t.withPhoto && t.category === "floral" },
  {
    key: "modern",
    label: "Modern",
    note: "Foto kalian jadi pusatnya, tiap tema punya konsep sendiri",
    match: (t) => t.withPhoto && t.category !== "adat" && t.category !== "floral",
  },
  { key: "tanpa-foto", label: "Tanpa foto", note: "Tetap ramai tanpa foto, harganya paling ringan", match: (t) => !t.withPhoto },
];

/** Kelompok satu tema: jenis acaranya untuk khitanan dan ulang tahun, selain itu kelompok tema nikah. */
export function categoryOf(t: CatalogItem): { key: string; label: string } {
  if (t.occasion !== "pernikahan") return { key: t.occasion, label: t.categoryLabel };
  return WEDDING_CATEGORIES.find((c) => c.match(t))!;
}
