import { defineManifest } from "../manifest";

export default defineManifest({
  id: "danau-angsa",
  name: "Danau Angsa",
  category: "signature",
  tier: "premium",
  description:
    "Lukisan cat air danau di pagi hari. Nama kalian berubah jadi foto yang turun pelan ke lengkung bunga, lalu dua angsa berenang sampai bertemu.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#c9cfee", accent: "#654f93", text: "#fffdf8" },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "centre",
      type: "select",
      label: "Gambar di tengah danau",
      help: "Foto diambil dari foto sampul, atau foto galeri pertama kalau foto sampulnya kosong.",
      options: [
        { value: "foto", label: "Foto kalian" },
        { value: "lukisan", label: "Lukisan mempelai" },
      ],
      default: "foto",
    },
    {
      key: "couple",
      type: "select",
      label: "Busana di lukisan",
      help: "Dipakai kalau yang dipilih lukisan, atau kalau belum ada foto.",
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
        "Kami menunggu Anda di tepi danau, di hari yang sudah lama kami nantikan.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Gambar bergerak",
      help: "Air beriak, angsa berenang, dan kelopak berjatuhan pelan. Kalau dimatikan, gambarnya diam.",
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
