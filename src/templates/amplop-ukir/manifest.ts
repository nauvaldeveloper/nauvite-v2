import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "amplop-ukir",
  name: "Amplop Ukir",
  category: "signature",
  tier: "premium",
  description:
    "Amplop kertas berukir motif kawung, dikunci medali emas berisi inisial kalian. Di balik ukirannya ada warna bata, di dalamnya ada foto kalian.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#ecd9cf", accent: "#8d4a40", text: "#5a2c27" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Motif kawung di amplop ini melambangkan hati yang bersih dan niat yang baik. Dengan niat itu pula kami memulai rumah tangga kami.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Bunga di saku amplop bergoyang dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
