import { defineManifest } from "../manifest";
import { adatArtFields } from "../adat/theme";

export default defineManifest({
  id: "minang-songket",
  name: "Minang Songket",
  category: "adat",
  tier: "premium",
  region: "Minang",
  description:
    "Pagi di ranah Minang berlapis: Marapi dan Singgalang, rumah gadang bergonjong di tepi sawah, dan sepasang penari tari piring, dibuka dengan pintu kayu berukir. Ornamen suntiang dan songket, label berbahasa Minang.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f3e2cf", accent: "#8e1b1b", text: "#2c1410" },
  version: 2,
  fields: adatArtFields("#3d0f0c", "Bukak Pintu", {
    coverHelp:
      "Foto: foto pasangan tampil di bingkai rumah adat. Ilustrasi pengantin: gambar pengantin Minang yang bergerak di depan rumah gadang, tanpa foto.",
    coverIllustration: "Ilustrasi pengantin",
  }),
});
