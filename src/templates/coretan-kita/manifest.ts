import { defineManifest } from "../manifest";

export default defineManifest({
  id: "coretan-kita",
  name: "Coretan Kita",
  category: "signature",
  tier: "basic",
  description:
    "Coretan spidol satu warna. Kalian berboncengan naik vespa lewat depan rumah, lalu foto hitam putih kalian ikut tertarik di tali belakangnya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#fdfaf4", accent: "#8a1f2d", text: "#8a1f2d" },
  paletteSwatches: {
    marun: { background: "#fdfaf4", accent: "#8a1f2d", text: "#8a1f2d" },
    hijau: { background: "#fbfaf3", accent: "#1f5a41", text: "#1f5a41" },
    biru: { background: "#faf9f5", accent: "#1f3f8f", text: "#1f3f8f" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna spidol",
      options: [
        { value: "marun", label: "Marun" },
        { value: "hijau", label: "Hijau botol" },
        { value: "biru", label: "Biru tinta" },
      ],
      default: "marun",
    },
    {
      key: "headline",
      type: "text",
      label: "Tulisan besar di sampul",
      help: "Pendek saja, dua sampai empat kata.",
      maxLength: 40,
      default: "Akhirnya nikah juga!",
    },
    {
      key: "nameOrder",
      type: "select",
      label: "Urutan nama",
      options: [
        { value: "pria", label: "Nama pria dulu" },
        { value: "wanita", label: "Nama wanita dulu" },
      ],
      default: "pria",
    },
    {
      key: "greeting",
      type: "select",
      label: "Salam pembuka",
      options: [
        { value: "umum", label: "Umum" },
        { value: "islami", label: "Islami" },
      ],
      default: "umum",
    },
    {
      key: "opening",
      type: "textarea",
      label: "Kalimat pembuka",
      help: "Pisahkan paragraf dengan baris kosong.",
      maxLength: 800,
      default:
        "Setelah sekian lama jalan bareng, kami mau lanjut boncengan seumur hidup.\n\nDatang ya, makan enak, foto bareng, dan doakan kami berdua.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Gambar bergerak",
      help: "Garis coretan bergoyang pelan dan vespanya jalan. Kalau dimatikan, gambarnya diam.",
      default: true,
    },
    {
      key: "autoScroll",
      type: "toggle",
      label: "Gulir otomatis",
      help: "Undangan berjalan pelan sendiri setelah dibuka. Tamu bisa menghentikannya kapan saja.",
      default: true,
    },
  ],
});
