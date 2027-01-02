import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "kupu-biru",
  name: "Kupu Biru",
  category: "signature",
  tier: "premium",
  description:
    "Puluhan kupu-kupu biru hinggap menutupi foto kalian. Saat undangan dibuka, semuanya terbang dan foto di dalam rangkaian hydrangea terlihat.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#e6eef8", accent: "#4f74ab", text: "#35507c" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Seperti kupu-kupu yang menemukan tamannya, kami menemukan satu sama lain.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Beberapa kupu-kupu tetap tinggal dan mengepakkan sayapnya. Kalau dimatikan, gambarnya diam.",
  }),
});
