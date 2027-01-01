import type { TemplateManifest } from "../manifest";

/** Isian yang sama untuk semua tema panggung (Malam Teratai, Rumah Kaca, Kotak Cincin). */
export const stageFields = ({ opening, moving }: { opening: string; moving: string }): TemplateManifest["fields"] => [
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
    default: opening,
  },
  { key: "moving", type: "toggle", label: "Gambar bergerak", help: moving, default: true },
  {
    key: "autoScroll",
    type: "toggle",
    label: "Gulir otomatis",
    help: "Undangan berjalan pelan sendiri setelah dibuka. Tamu bisa menghentikannya kapan saja.",
    default: true,
  },
];
