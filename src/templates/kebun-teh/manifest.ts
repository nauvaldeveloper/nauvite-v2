import { defineManifest } from "../manifest";

export default defineManifest({
  id: "kebun-teh",
  name: "Kebun Teh",
  category: "signature",
  tier: "basic",
  description:
    "Undangan bernuansa perkebunan teh di pagi hari. Bukit teh berbaris, kabut yang bergeser pelan, foto kalian di jendela pondok, dan kartu acara bergaya tiket masuk kebun.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#e8ecdc", accent: "#3f7a4a", text: "#1f3326" },
  paletteSwatches: {
    pagi: { background: "#e8ecdc", accent: "#3f7a4a", text: "#1f3326" },
    senja: { background: "#efe5cf", accent: "#8a6d22", text: "#2e2a1c" },
    kabut: { background: "#e4e7e1", accent: "#557263", text: "#26302b" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna",
      options: [
        { value: "pagi", label: "Pagi (hijau segar)" },
        { value: "senja", label: "Senja (hijau keemasan)" },
        { value: "kabut", label: "Kabut (sage)" },
      ],
      default: "pagi",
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
      key: "salutation",
      type: "select",
      label: "Sapaan tamu",
      help: "Tulisan sebelum nama tamu di sampul dan di awal undangan.",
      options: [
        { value: "untuk", label: "Untuk (santai)" },
        { value: "yth", label: "Yth. (resmi)" },
      ],
      default: "untuk",
    },
    {
      key: "opening",
      type: "textarea",
      label: "Kalimat pembuka",
      help: "Pisahkan paragraf dengan baris kosong.",
      maxLength: 800,
      default:
        "Seperti pucuk teh yang tumbuh pelan dan dirawat setiap pagi, cinta kami tumbuh dan kini siap melangkah bersama. Dengan penuh syukur, kami mengundang Anda ke hari pernikahan kami.\n\nKehadiran dan doa restu Anda akan membuat hari itu semakin hangat.",
    },
    {
      key: "mist",
      type: "toggle",
      label: "Kabut bergerak",
      help: "Kabut di sampul, halaman pertama, dan penutup bergeser pelan.",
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
