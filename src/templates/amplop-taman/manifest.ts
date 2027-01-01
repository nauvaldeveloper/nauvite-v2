import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "amplop-taman",
  name: "Amplop Taman",
  category: "signature",
  tier: "premium",
  description:
    "Amplop kertas krem diikat tali emas dan melati di atas kain hijau sage. Di dalamnya ada taman bunga, dan foto kalian muncul dari sana.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#dfe2d2", accent: "#44573a", text: "#2f3d27" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Undangan ini kami ikat dengan melati, bunga yang selalu hadir di hari bahagia. Semoga harumnya sampai kepada Anda sebelum harinya tiba.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Bunga di saku amplop bergoyang dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
