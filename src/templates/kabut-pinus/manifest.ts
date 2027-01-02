import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "kabut-pinus",
  name: "Kabut Pinus",
  category: "signature",
  tier: "premium",
  description:
    "Jalan setapak di hutan pinus yang masih berkabut. Kabutnya tersibak, lalu foto kalian muncul di gapura kayu berhias pakis dan bunga putih.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#dfe5da", accent: "#3f5a46", text: "#24372b" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Jalan kami bertemu di tempat yang tenang, dan dari sini kami ingin berjalan bersama.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Kabutnya bergeser pelan di antara pohon. Kalau dimatikan, gambarnya diam.",
  }),
});
