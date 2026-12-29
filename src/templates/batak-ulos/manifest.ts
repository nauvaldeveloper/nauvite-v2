import { defineManifest } from "../manifest";
import { adatArtFields } from "../adat/theme";

export default defineManifest({
  id: "batak-ulos",
  name: "Batak Ulos",
  category: "adat",
  tier: "premium",
  region: "Batak",
  description:
    "Pagi di Danau Toba berlapis: pegunungan berkabut, rumah bolon di tepi Samosir, dan sepasang penari tortor, dibuka dengan pintu kayu bergorga. Ornamen ulos dan sortali, label berbahasa Batak Toba.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f1e3d3", accent: "#9b1c1f", text: "#2b1715" },
  version: 2,
  fields: adatArtFields("#3a1012", "Ungkap Pintu", {
    coverHelp:
      "Foto: foto pasangan tampil di bingkai rumah adat. Ilustrasi pengantin: gambar pengantin Batak yang bergerak di depan rumah bolon, tanpa foto.",
    coverIllustration: "Ilustrasi pengantin",
  }),
});
