import { defineManifest } from "../manifest";

/**
 * Gabungan tiga tema Signature lama. Id-nya tetap royal-gold supaya undangan klien yang memakai Royal Gold
 * tidak perlu diubah (tanpa pilihan warna, hasilnya sama persis seperti dulu).
 */
export default defineManifest({
  id: "royal-gold",
  name: "Royal Classic",
  category: "signature",
  tier: "basic",
  description:
    "Undangan klasik dengan foto di bingkai lengkung dan nama bertulisan tangan. Tersedia tiga warna: Royal Gold yang hitam keemasan, Floral Light yang terang untuk acara siang, dan Midnight Dark yang biru gelap untuk resepsi malam.",
  badges: ["populer"],
  withPhoto: true,
  swatch: { background: "#1c140c", accent: "#c9a24e", text: "#f1e7d6" },
  paletteSwatches: {
    gold: { background: "#1c140c", accent: "#c9a24e", text: "#f1e7d6" },
    floral: { background: "#fbf6ea", accent: "#8b5e3c", text: "#3d2b1f" },
    midnight: { background: "#0a1020", accent: "#86cfe3", text: "#eaf1f8" },
  },
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna",
      options: [
        { value: "gold", label: "Royal Gold" },
        { value: "floral", label: "Floral Light" },
        { value: "midnight", label: "Midnight Dark" },
      ],
      default: "gold",
    },
  ],
});
