import { defineManifest } from "../manifest";
import { adatArtFields } from "../adat/theme";

export default defineManifest({
  id: "india-mahal",
  name: "India Mahal",
  category: "adat",
  tier: "premium",
  region: "India",
  description:
    "Istana merah muda di tepi kolam teratai dengan gajah berhias, penari Kathak, dan pemain dhol, dibuka dengan pintu mahal hijau merak berukir emas. Ornamen kubah istana, teratai emas, dan ronce marigold.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f7dfcf", accent: "#a81e57", text: "#3a1226" },
  version: 2,
  fields: adatArtFields("#5b0f35", "Buka Pintu Mahal", {
    coverHelp:
      "Ilustrasi pengantin: gambar pengantin India yang bergerak di depan istana. Foto: foto pasangan tampil di bingkai kubah istana.",
    coverIllustration: "Ilustrasi pengantin",
    coverDefault: "ilustrasi",
  }),
});
