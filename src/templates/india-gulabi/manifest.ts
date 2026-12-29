import { defineManifest } from "../manifest";
import { adatFields, type AdatCoverTextFields } from "../adat/theme";

export default defineManifest({
  id: "india-gulabi",
  name: "India Gulabi",
  category: "adat",
  tier: "premium",
  region: "India Muslim",
  description:
    "Nuansa merah muda lembut untuk pernikahan India Islami. Sampulnya lingkaran emas berhias mawar dan sepasang pengantin di depan paviliun marmer, lalu pengantin berhijab dan bersorban yang bergerak di depan istana.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#fbece8", accent: "#c2185b", text: "#4a1230" },
  version: 1,
  fields: [
    ...adatFields("#8e1550", "Masuk Paviliun", {
    coverHelp:
      "Ilustrasi pengantin: gambar pengantin India yang bergerak di depan istana. Foto: foto pasangan tampil di bingkai kubah istana.",
    coverIllustration: "Ilustrasi pengantin",
    coverDefault: "ilustrasi",
    openingHelp: "Tamu seperti berjalan masuk ke paviliun saat menekan tombol buka. Kalau dimatikan, sampul cukup memudar.",
    greetingDefault: "islami",
    }),
    {
      key: "coverText",
      type: "select",
      label: "Tulisan di lingkaran sampul",
      options: [
        { value: "wedding", label: "The Wedding Of dan nama" },
        { value: "nama", label: "Nama saja" },
        { value: "lengkap", label: "Nikah Mubarak, nama, dan tanggal" },
      ],
      default: "wedding",
    },
    {
      key: "heroNames",
      type: "select",
      label: "Letak nama di halaman pertama (HP)",
      help: "Untuk gaya sampul Ilustrasi pengantin.",
      options: [
        { value: "bawah", label: "Di bawah pengantin" },
        { value: "atas", label: "Di atas pengantin" },
      ],
      default: "bawah",
    },
  ] satisfies AdatCoverTextFields,
});
