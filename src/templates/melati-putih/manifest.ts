import { defineManifest } from "../manifest";
import { illustratedFields } from "../illustrated/theme";

export default defineManifest({
  id: "melati-putih",
  name: "Melati Putih",
  category: "floral",
  tier: "premium",
  description:
    "Roncean melati yang menjuntai, sedap malam, mawar putih, dan daun pandan di atas kertas gading, bagian gelap hijau tua. Bersih dan sakral, cocok untuk akad.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#ece9dc", accent: "#2b4535", text: "#23362b" },
  giftAddress: true,
  version: 1,
  fields: illustratedFields("#2b4535"),
});
