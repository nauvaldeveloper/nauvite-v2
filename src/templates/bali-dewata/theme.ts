import { buildingBackdrop, defineAdatTheme } from "../adat/theme";
import { BaliCouple } from "./couple";

/**
 * Bali Dewata: tema adat Bali (Premium) di kerangka adat.
 * Kertas krem hangat, teks cokelat tua, aksen merah bata dan emas prada. Pemandangan fajar
 * dengan Gunung Agung, sawah bertingkat dengan candi bentar, meru, dan penjor, sepasang
 * penari (Legong di kiri, Baris di kanan), pintu kori merah berukir emas, bunga kamboja,
 * kain poleng.
 * Ornamen: atap meru bertingkat, kamboja emas, patra, lamak janur gantung.
 * Aset: public/templates/bali-dewata/ (gambar dari Figma AI, lihat docs/ASET.md).
 *
 * Label bahasa Bali sebaiknya dicek penutur asli sebelum rilis. Tanpa aksara Bali
 * karena belum ada font aksara Bali yang dipasang.
 */
export default defineAdatTheme({
  id: "bali-dewata",
  palette: {
    paper: "#f7efe3",
    ink: "#2a1a12",
    muted: "#75604f",
    accent: "#9a3b1f",
    gold: "#b5892f",
    cream: "#fcf6ec",
    photoBg: "#efdcc6",
  },
  labels: {
    open: "Buka Lawang",
    heroKicker: "Rahina Pawiwahan",
    couple: "Kedua Mempelai",
    events: "Rangkaian Upacara",
    story: "Kisah Kami",
    gifts: "Tanda Kasih",
    wishes: "Doa dan Ucapan",
    closingKicker: "Matur Suksma",
  },
  vars: {
    // Papan nama merah bata gelap, serasi dengan pintu kori
    "--plaque-top": "#8a2c16",
    "--plaque-bottom": "#4a160a",
    "--door-wall": "#24110a",
    "--crown-h": "58px",
    "--mountain-scale-side": "1.9",
    "--mountain-shift-side": "-22%",
    // Lapisan depan cermin memotong gapura di layar lebar (sama seperti Minang dan India Mahal)
    "--front-papan-display": "none",
    // Buket sudut kartu acara dinaikkan agar tidak menutup judul acara yang panjang
    "--cluster-top": "-50px",
  },
  sceneLook: "papan",
  heroArt: BaliCouple,
  heroArtScene: {
    vars: buildingBackdrop(0.537),
  },
  scene: {
    greeting: "Om Swastiastu",
    kicker: "Pawiwahan",
  },
});
