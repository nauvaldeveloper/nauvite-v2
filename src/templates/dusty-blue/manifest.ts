import { defineManifest } from "../manifest";
import { illustratedFields } from "../illustrated/theme";

export default defineManifest({
  id: "dusty-blue",
  name: "Dusty Blue",
  category: "floral",
  tier: "premium",
  description:
    "Hortensia biru pudar, mawar putih, dan daun eukaliptus keperakan di atas kertas putih kebiruan, bagian gelap berwarna biru dongker.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#e6ebef", accent: "#2f4058", text: "#2c3a4d" },
  giftAddress: true,
  version: 1,
  fields: illustratedFields("#2f4058"),
});
