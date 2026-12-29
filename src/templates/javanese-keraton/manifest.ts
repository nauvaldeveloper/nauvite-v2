import { defineManifest } from "../manifest";
import { adatArtFields } from "../adat/theme";

export default defineManifest({
  id: "javanese-keraton",
  name: "Javanese Keraton",
  category: "adat",
  tier: "premium",
  region: "Jawa",
  description:
    "Senja Jawa Tengah berlapis: Merapi dan Merbabu, sawah terasering, dan wayang kulit Rama Shinta, dibuka dengan pintu gebyok ukir. Ornamen gunungan dan keris, label berbahasa Jawa.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#efe2cc", accent: "#4a2c1d", text: "#3a2418" },
  version: 2,
  fields: adatArtFields("#4a2c1d", "Buka Lawang", {
    coverHelp:
      "Foto: foto pasangan tampil di bingkai rumah adat. Ilustrasi pengantin: gambar pengantin Jawa yang bergerak di depan pendopo keraton, tanpa foto.",
    coverIllustration: "Ilustrasi pengantin",
  }),
});
