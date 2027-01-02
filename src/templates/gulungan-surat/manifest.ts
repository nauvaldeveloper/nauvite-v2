import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "gulungan-surat",
  name: "Gulungan Surat",
  category: "signature",
  tier: "premium",
  description:
    "Gulungan perkamen bertangkai emas di atas satin biru tua, diikat tali dan medali inisial. Gulungannya terbuka ke bawah, dan seluruh isi undangan tertulis di sana.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#27395a", accent: "#dcb469", text: "#f6ecd6" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Kabar baik dulu dikirim lewat gulungan surat. Kali ini kabar baiknya dari kami, dan surat ini kami tulis khusus untuk Anda.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Rumbai dan bunga bergoyang pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
