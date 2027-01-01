import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "kotak-cincin",
  name: "Kotak Cincin",
  category: "signature",
  tier: "premium",
  description:
    "Kotak beludru hijau zamrud di atas kain sutra. Tutupnya terangkat, cincin kalian berkilau, dan foto kalian ada di balik tutupnya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#ece4d6", accent: "#1f4a38", text: "#1f4a38" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Dua cincin ini sudah kami siapkan. Tinggal satu hari lagi yang kami tunggu, yaitu hari saat kami memakainya.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Cahaya di dalam kotak berkilau dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
