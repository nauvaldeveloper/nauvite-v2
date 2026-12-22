import { defineManifest } from "../manifest";
import { illustratedFields } from "../illustrated/theme";

export default defineManifest({
  id: "burgundy",
  name: "Burgundy",
  category: "floral",
  tier: "premium",
  description:
    "Mawar merah anggur, peoni, dan mawar blush dengan daun berlapis emas di atas kertas krem, bagian gelap berwarna marun. Elegan untuk resepsi malam.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f1e3de", accent: "#4f1424", text: "#3d1f27" },
  giftAddress: true,
  version: 1,
  fields: illustratedFields("#4f1424"),
});
