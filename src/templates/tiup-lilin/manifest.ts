import { defineManifest } from "../manifest";

export default defineManifest({
  id: "tiup-lilin",
  name: "Tiup Lilin",
  category: "signature",
  occasion: "ulang-tahun",
  tier: "basic",
  description:
    "Undangan ulang tahun yang dibuka dengan meniup lilin. Kue bertingkat dengan lilin angka sesuai umur, konfeti, lelehan krim, dan balon. Tiga warna ceria untuk anak, termasuk ungu hitam dengan pita pink, dan satu warna gelap keemasan untuk remaja dan dewasa.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#f8c3c4", accent: "#c3263c", text: "#4a1420" },
  paletteSwatches: {
    stroberi: { background: "#f8c3c4", accent: "#c3263c", text: "#4a1420" },
    langit: { background: "#bfe1f3", accent: "#1c66a8", text: "#12304e" },
    anggur: { background: "#cbb3f2", accent: "#35234f", text: "#2b1a45" },
    malam: { background: "#1b1828", accent: "#e6bd66", text: "#f7f0e2" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna",
      options: [
        { value: "stroberi", label: "Stroberi (merah muda)" },
        { value: "langit", label: "Langit (biru kuning)" },
        { value: "anggur", label: "Anggur (ungu hitam, pita pink)" },
        { value: "malam", label: "Malam (gelap keemasan, untuk remaja dan dewasa)" },
      ],
      default: "stroberi",
    },
    {
      key: "age",
      type: "text",
      label: "Umur",
      help: "Angka saja, mis. 7. Jadi lilin di atas kue. Kalau dikosongkan, kuenya memakai tiga lilin biasa.",
      maxLength: 3,
      default: "",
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
        "Ada yang bertambah umur, dan rasanya kurang lengkap kalau dirayakan sendiri. Datang ya, kita potong kue dan main bersama.\n\nKehadiran dan doa kamu akan jadi kado yang paling diingat.",
    },
    {
      key: "balloons",
      type: "toggle",
      label: "Balon bergerak",
      help: "Balon di sampul, halaman pertama, dan penutup mengayun pelan.",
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
