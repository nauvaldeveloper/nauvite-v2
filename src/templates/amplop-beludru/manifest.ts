import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "amplop-beludru",
  name: "Amplop Beludru",
  category: "signature",
  tier: "premium",
  description:
    "Amplop beludru biru di atas kain satin, diikat benang emas di dua kancing. Benangnya terurai, tutupnya terbuka, lalu foto kalian naik dari dalamnya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#e6ddd0", accent: "#4a6789", text: "#2b3b4e" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Ada satu kabar yang kami simpan baik-baik di dalam amplop ini. Kami akan menikah, dan kami ingin Anda ikut mendengarnya langsung dari kami.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Bunga di saku amplop bergoyang dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
