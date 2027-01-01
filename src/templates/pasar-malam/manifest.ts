import { defineManifest } from "../manifest";

export default defineManifest({
  id: "pasar-malam",
  name: "Pasar Malam",
  category: "signature",
  tier: "premium",
  description:
    "Pasar malam kecil dari tanah liat. Bianglalanya berputar di sampul, lalu saat dibuka satu gondola turun membawa kedua mempelai ke tengah warung dan lampu-lampu yang menyala.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#1d5068", accent: "#b5452c", text: "#fff3dc" },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "couple",
      type: "select",
      label: "Mempelai di gondola",
      options: [
        { value: "hijab", label: "Berhijab dan berpeci" },
        { value: "sanggul", label: "Bersanggul dan tanpa peci" },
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
        "Lampunya sudah menyala dan bianglalanya sudah berputar. Tinggal menunggu kedatangan Anda.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Gambar bergerak",
      help: "Bianglala berputar dan gondola berayun pelan. Kalau dimatikan, gambarnya diam.",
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
