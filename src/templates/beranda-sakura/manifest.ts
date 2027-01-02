import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "beranda-sakura",
  name: "Beranda Sakura",
  category: "signature",
  tier: "premium",
  description:
    "Pintu geser kertas di beranda kayu. Setelah digeser, tamu melangkah ke taman sakura di tepi kolam dan menemukan foto kalian.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f6e4df", accent: "#9c5f63", text: "#5e3f38" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Musim berganti, dan akhirnya tiba musim kami untuk menetap di satu hati.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Kelopak sakura berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
