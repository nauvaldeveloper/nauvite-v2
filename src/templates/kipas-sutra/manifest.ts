import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "kipas-sutra",
  name: "Kipas Sutra",
  category: "signature",
  tier: "premium",
  description:
    "Kipas lukis bunga di atas satin merah marun. Kipasnya mekar, lalu foto kalian muncul di bingkai emas bulat. Cocok untuk pernikahan Tionghoa.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#8a1b29", accent: "#e5bd72", text: "#fdf0dc" },
  giftAddress: true,
  version: 1,
  fields: [
    ...stageFields({
      opening:
        "Seperti kipas yang dibuka perlahan, hari yang kami tunggu akhirnya tiba. Kami ingin membukanya bersama orang-orang terdekat.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
      moving: "Rumbai kipas berayun dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
    }),
    {
      key: "mark",
      type: "select",
      label: "Hiasan judul",
      help: "Aksara 囍 berarti kebahagiaan ganda, biasa dipakai di pernikahan Tionghoa.",
      options: [
        { value: "aksara", label: "Aksara 囍" },
        { value: "kipas", label: "Kipas kecil" },
      ],
      default: "aksara",
    },
  ],
});
