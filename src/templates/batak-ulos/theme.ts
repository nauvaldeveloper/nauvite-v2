import { buildingBackdrop, defineAdatTheme } from "../adat/theme";
import { BatakCouple } from "./couple";

/**
 * Batak Ulos: tema adat Premium keempat.
 * Kertas gading, teks hitam kecokelatan, aksen merah ulos dan emas. Pemandangan pagi
 * Danau Toba (pegunungan berkabut, Samosir dengan rumah bolon, sepasang penari tortor),
 * pintu kayu bergorga merah-hitam-putih, bunga mawar merah dan melati.
 * Ornamen: atap rumah bolon, sortali, motif ulos, ukiran gorga.
 * Aset: public/templates/batak-ulos/ (gambar dari Canva AI, diolah dengan scripts/olah-aset.mjs).
 *
 * Label bahasa Batak Toba perlu dicek penutur asli sebelum rilis.
 */
export default defineAdatTheme({
  id: "batak-ulos",
  palette: {
    paper: "#f7f0e6",
    ink: "#2b1715",
    muted: "#735752",
    accent: "#9b1c1f",
    gold: "#b0822c",
    cream: "#fcf6ec",
    photoBg: "#ecd8c4",
  },
  labels: {
    open: "Ungkap Pintu",
    heroKicker: "Marhitung Ari",
    couple: "Na Marbagas",
    events: "Tingki dohot Inganan",
    story: "Turi-turian Holong",
    gifts: "Tanda Holong",
    wishes: "Tangiang dohot Pasu-pasu",
    closingKicker: "Mauliate",
  },
  vars: {
    // Papan nama merah ulos gelap, serasi dengan pintu gorga
    "--plaque-top": "#5a1517",
    "--plaque-bottom": "#2e0b0c",
    "--door-wall": "#1a0b0a",
    // Sortali melebar seperti siger
    "--crown-h": "56px",
    // Pegunungan Toba gambarnya pendek: di desktop dibuat lebih tinggi dan turun sampai
    // ke belakang rumah bolon supaya tidak ada celah langit di antaranya
    "--mountain-scale-side": "1.9",
    "--mountain-shift-side": "-12%",
    // Lapisan depan di desktop memakai bagian bawah gambar (sawah/tepi danau), bukan ujung atap
    // Lapisan depan cermin memotong rumah adat di layar lebar (sama seperti Minang dan Bali)
    "--front-papan-display": "none",
  },
  sceneLook: "papan",
  heroArt: BatakCouple,
  heroArtScene: {
    vars: buildingBackdrop(0.474),
  },
  scene: {
    greeting: "Horas",
    kicker: "Ulaon Unjuk",
  },
});
