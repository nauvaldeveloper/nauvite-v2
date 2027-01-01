import { defineManifest } from "../manifest";

export default defineManifest({
  id: "negeri-rajut",
  name: "Negeri Rajut",
  category: "signature",
  tier: "premium",
  description:
    "Lembah sawah dan gunung yang seluruhnya dari benang rajut. Nama kedua mempelai terajut di balon udara, lalu saat dibuka balonnya naik menembus awan wol dan kedua mempelai muncul di keranjangnya.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#a9c3de", accent: "#b04a4f", text: "#fbf4e6" },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "couple",
      type: "select",
      label: "Boneka mempelai",
      options: [
        { value: "hijab", label: "Berhijab dan berpeci" },
        { value: "rambut", label: "Bersanggul dan tanpa peci" },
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
        "Sebentar lagi kami berangkat berdua, dan kami ingin Anda ada di sana untuk mengantar.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Gambar bergerak",
      help: "Balon mengapung dan awan lewat pelan. Kalau dimatikan, gambarnya diam.",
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
