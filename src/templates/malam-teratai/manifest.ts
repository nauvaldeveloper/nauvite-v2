import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "malam-teratai",
  name: "Malam Teratai",
  category: "signature",
  tier: "premium",
  description:
    "Kolam teratai di bawah bulan purnama. Kuncup di tengah kolam mekar selembar demi selembar, lalu foto kalian muncul dari dalam bunganya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#1d4764", accent: "#f3d9a6", text: "#fff3e2" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Seperti teratai yang menunggu malamnya untuk mekar, hari yang lama kami nantikan akhirnya tiba.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Lilin berkelip, air beriak, dan kunang-kunang terbang pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
