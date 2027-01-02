import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "jendela-toskana",
  name: "Jendela Toskana",
  category: "signature",
  tier: "premium",
  description:
    "Jendela berdaun hijau di dinding hangat penuh bugenvil dan mawar. Daun jendelanya terbuka, lalu foto kalian terlihat di dalamnya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f3d9b4", accent: "#6c7a55", text: "#6b4327" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Di rumah kecil penuh bunga inilah kisah kami berlanjut, dan jendelanya kami buka untuk Anda.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Kelopak bugenvil berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
