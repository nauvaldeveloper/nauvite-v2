import { defineManifest } from "../manifest";

export default defineManifest({
  id: "satu-garis",
  name: "Satu Garis",
  category: "signature",
  tier: "basic",
  description:
    "Satu garis tipis yang menggambar sendiri: wajah kalian berdua di sampul, lalu lengkungan yang membingkai foto hitam putih kalian.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#fbfaf7", accent: "#1e1e1e", text: "#1e1e1e" },
  paletteSwatches: {
    hitam: { background: "#fbfaf7", accent: "#1e1e1e", text: "#1e1e1e" },
    bata: { background: "#faf4ec", accent: "#96472b", text: "#96472b" },
    malam: { background: "#1a1e27", accent: "#f2ede2", text: "#f2ede2" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna garis",
      options: [
        { value: "hitam", label: "Hitam di kertas putih" },
        { value: "bata", label: "Merah bata" },
        { value: "malam", label: "Putih di malam gelap" },
      ],
      default: "hitam",
    },
    {
      key: "couple",
      type: "select",
      label: "Gambar di sampul",
      options: [
        { value: "hijab", label: "Mempelai wanita berhijab" },
        { value: "sanggul", label: "Mempelai wanita bersanggul" },
      ],
      default: "hijab",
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
        "Jalan kami berdua dulu sendiri-sendiri. Pelan-pelan bertemu, lalu tidak pernah putus lagi.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    },
    {
      key: "drawing",
      type: "toggle",
      label: "Garis menggambar sendiri",
      help: "Kalau dimatikan, gambarnya langsung tampil utuh.",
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
