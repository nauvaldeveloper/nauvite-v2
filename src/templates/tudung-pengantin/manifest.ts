import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "tudung-pengantin",
  name: "Tudung Pengantin",
  category: "signature",
  tier: "premium",
  description:
    "Foto kalian tertutup tudung tile bermutiara, wajahnya samar-samar. Begitu disentuh, tudungnya tersingkap ke samping dan jadi bingkai fotonya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#8d7265", accent: "#fff6ec", text: "#fff6ec" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Ada hari yang kami simpan rapat sampai waktunya tiba. Sekarang tudungnya sudah kami singkap, dan Anda termasuk yang pertama kami beri tahu.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Tudungnya melambai pelan tertiup angin. Kalau dimatikan, gambarnya diam.",
  }),
});
