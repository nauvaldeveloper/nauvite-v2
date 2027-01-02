import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "taman-kertas",
  name: "Taman Kertas",
  category: "signature",
  tier: "premium",
  description:
    "Taman dari guntingan kertas bertumpuk, lengkap dengan bunga dan daunnya. Gerbangnya dibuka, lalu foto kalian muncul di tengah taman.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#6f8450", accent: "#fbf6e6", text: "#fbf6e6" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Taman kecil ini kami gunting dan susun selembar demi selembar, sama seperti cerita kami. Gerbangnya sudah terbuka, silakan masuk.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Daun dan bunga kertasnya bergoyang pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
