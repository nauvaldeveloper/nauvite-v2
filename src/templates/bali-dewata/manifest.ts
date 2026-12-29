import { defineManifest } from "../manifest";
import { adatArtFields } from "../adat/theme";

export default defineManifest({
  id: "bali-dewata",
  name: "Bali Dewata",
  category: "adat",
  tier: "premium",
  region: "Bali",
  description:
    "Fajar di kaki Gunung Agung, sawah bertingkat dengan candi bentar dan penjor, serta sepasang penari Legong dan Baris, dibuka dengan pintu kori merah berukir emas. Ornamen atap meru dan lamak janur, bunga kamboja, kain poleng.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f1e2cc", accent: "#9a3b1f", text: "#2a1a12" },
  version: 2,
  fields: adatArtFields("#4a160a", "Buka Lawang", {
    coverHelp:
      "Foto: foto pasangan tampil di bingkai rumah adat. Ilustrasi pengantin: gambar pengantin Bali yang bergerak di depan candi bentar, tanpa foto.",
    coverIllustration: "Ilustrasi pengantin",
  }),
});
