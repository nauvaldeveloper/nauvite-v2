import { defineManifest } from "../manifest";

export default defineManifest({
  id: "kaca-patri",
  name: "Kaca Patri",
  category: "signature",
  tier: "premium",
  description:
    "Dua daun pintu kaca patri bermotif mawar. Saat dibuka, cahaya pagi masuk dan kedua mempelai berdiri di tamannya. Tersedia dengan masjid, gereja, atau taman saja.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f6dcb8", accent: "#a3324c", text: "#1f4a3f" },
  paletteSwatches: {
    islami: { background: "#f6dcb8", accent: "#17695a", text: "#1f4a3f" },
    kristen: { background: "#f6dcb8", accent: "#a3324c", text: "#1f4a3f" },
    taman: { background: "#f6dcb8", accent: "#d08a2e", text: "#1f4a3f" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Suasana",
      help: "Mengatur bangunan di belakang mempelai serta salam pembuka dan penutupnya.",
      options: [
        { value: "islami", label: "Islami, dengan masjid" },
        { value: "kristen", label: "Kristen, dengan gereja" },
        { value: "taman", label: "Umum, taman saja" },
      ],
      default: "islami",
    },
    {
      key: "couple",
      type: "select",
      label: "Gambar mempelai",
      options: [
        { value: "ikut", label: "Mengikuti suasana" },
        { value: "hijab", label: "Berhijab dan berpeci" },
        { value: "gaun", label: "Gaun dan jas" },
      ],
      default: "ikut",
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
      key: "opening",
      type: "textarea",
      label: "Kalimat pembuka",
      help: "Pisahkan paragraf dengan baris kosong.",
      maxLength: 800,
      default:
        "Kami membuka pintu untuk Anda, keluarga dan sahabat yang selama ini menemani kami.\n\nDengan penuh syukur kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Cahaya bergerak",
      help: "Cahaya matahari bergeser pelan di kaca. Kalau dimatikan, gambarnya diam.",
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
