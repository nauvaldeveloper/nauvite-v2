import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "seribu-lentera",
  name: "Seribu Lentera",
  category: "signature",
  tier: "premium",
  description:
    "Halaman istana di malam hari. Lenteranya menyala satu per satu, lalu foto kalian tampak di bawah gapura berukir yang terang keemasan.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#0b1a3c", accent: "#e8c07a", text: "#fbefd6" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Di antara ribuan cahaya malam, Tuhan mempertemukan kami. Kini kami mohon doa Anda untuk langkah berikutnya.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Cahaya lentera berkedip lembut dan air kolamnya berkilau. Kalau dimatikan, gambarnya diam.",
  }),
});
