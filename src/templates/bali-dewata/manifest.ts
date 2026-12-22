import { defineManifest } from "../manifest";
import { adatFields } from "../adat/theme";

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
  fields: adatFields("#4a160a", "Buka Lawang"),
});
