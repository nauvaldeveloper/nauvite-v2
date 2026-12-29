import { defineManifest } from "../manifest";

export default defineManifest({
  id: "teman-pesta",
  name: "Teman Pesta",
  category: "signature",
  occasion: "ulang-tahun",
  tier: "basic",
  description:
    "Undangan ulang tahun kartun. Di sampulnya ada kue dengan lilin angka umur, ditemani karakter yang berkedip dari balik kue. Begitu lilinnya ditiup, karakternya melompat ke atas kue dan konfeti berhamburan. Pilih teman pestanya: kucing ungu, kucing peri, dino, beruang astronot, atau unicorn.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#c9adf5", accent: "#5c35a3", text: "#2b1a45" },
  paletteSwatches: {
    kucing: { background: "#c9adf5", accent: "#5c35a3", text: "#2b1a45" },
    peri: { background: "#dcd0ff", accent: "#ff9ccb", text: "#3a2670" },
    dino: { background: "#bfe6b4", accent: "#e8683c", text: "#1f4a33" },
    astronot: { background: "#33498f", accent: "#ff9d6b", text: "#f5f8ff" },
    unicorn: { background: "#ffc4de", accent: "#c24a8c", text: "#5a2450" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Karakter",
      help: "Warna dan latar undangan ikut berubah sesuai karakternya.",
      options: [
        { value: "kucing", label: "Kucing ungu" },
        { value: "peri", label: "Kucing peri (pastel, pelangi)" },
        { value: "dino", label: "Dino hijau" },
        { value: "astronot", label: "Beruang astronot" },
        { value: "unicorn", label: "Unicorn merah muda" },
      ],
      default: "kucing",
    },
    {
      key: "age",
      type: "text",
      label: "Umur",
      help: "Angka saja, mis. 5. Jadi lilin di atas kue dan lencana di halaman pertama. Boleh dikosongkan.",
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
        "Sebentar lagi ada yang ulang tahun, dan kamu diundang ke pestanya. Ada kue, ada permainan, dan ada teman-teman yang sudah menunggu.\n\nDatang ya. Kalau kamu ikut, pestanya pasti lebih ramai.",
    },
    {
      key: "moving",
      type: "toggle",
      label: "Karakter bergerak",
      help: "Karakternya berkedip dan melambai, awan dan bintang bergerak pelan.",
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
