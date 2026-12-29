import { defineManifest } from "../manifest";

export default defineManifest({
  id: "kain-sarung",
  name: "Kain Sarung",
  category: "signature",
  occasion: "khitanan",
  tier: "basic",
  description:
    "Undangan khitanan dengan kain sarung kotak-kotak dan label tenun sebagai sampulnya. Kainnya tersingkap ke halaman masjid di pagi hari, foto anak tampil di gerbangnya, dan layang-layang terbang di langit.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#1d4a3a", accent: "#e0b354", text: "#fbf4e2" },
  paletteSwatches: {
    hijau: { background: "#1d4a3a", accent: "#e0b354", text: "#fbf4e2" },
    marun: { background: "#6b1f2b", accent: "#e6b866", text: "#fdf3e4" },
    biru: { background: "#1f3a63", accent: "#e3b75c", text: "#f6f3ea" },
  },
  giftAddress: true,
  version: 1,
  fields: [
    {
      key: "palette",
      type: "select",
      label: "Warna sarung",
      options: [
        { value: "hijau", label: "Hijau botol" },
        { value: "marun", label: "Marun" },
        { value: "biru", label: "Biru tua" },
      ],
      default: "hijau",
    },
    {
      key: "eventName",
      type: "text",
      label: "Nama acara",
      help: "Tampil di label sampul, mis. Tasyakuran Khitan, Walimatul Khitan, atau Syukuran Sunatan.",
      maxLength: 32,
      default: "Tasyakuran Khitan",
    },
    {
      key: "greeting",
      type: "select",
      label: "Salam pembuka",
      options: [
        { value: "islami", label: "Islami" },
        { value: "umum", label: "Umum" },
      ],
      default: "islami",
    },
    {
      key: "salutation",
      type: "select",
      label: "Sapaan tamu",
      help: "Tulisan sebelum nama tamu di sampul dan di awal undangan.",
      options: [
        { value: "yth", label: "Yth. (resmi)" },
        { value: "untuk", label: "Untuk (santai)" },
      ],
      default: "yth",
    },
    {
      key: "opening",
      type: "textarea",
      label: "Kalimat pembuka",
      help: "Pisahkan paragraf dengan baris kosong.",
      maxLength: 800,
      default:
        "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud mengadakan tasyakuran khitanan putra kami. Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.\n\nMohon doanya, semoga putra kami tumbuh menjadi anak yang saleh, sehat, dan berbakti kepada orang tua.",
    },
    {
      key: "kites",
      type: "toggle",
      label: "Layang-layang bergerak",
      help: "Layang-layang di halaman pertama dan penutup bergoyang pelan tertiup angin.",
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
