import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "rumah-kaca",
  name: "Rumah Kaca",
  category: "signature",
  tier: "premium",
  description:
    "Lukisan rumah kaca penuh anggrek. Pintunya terbuka, kupu-kupu keluar, lalu tamu melangkah masuk sampai ke foto kalian di ujung taman.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#efe6d3", accent: "#5c6e4e", text: "#4c5b42" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Pintu taman ini kami buka untuk orang-orang yang kami sayangi.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Kupu-kupu terbang dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
