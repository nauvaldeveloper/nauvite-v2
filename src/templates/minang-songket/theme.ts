import { buildingBackdrop, defineAdatTheme } from "../adat/theme";
import { MinangCouple } from "./couple";

/**
 * Minang Songket: tema adat Premium kelima.
 * Kertas gading, teks cokelat tua, aksen merah songket dan emas. Pemandangan pagi
 * Sumatra Barat (Marapi dan Singgalang, rumah gadang bergonjong di tepi sawah, sepasang
 * penari tari piring), pintu kayu berukir khas Minang, bunga raya, mawar, dan melati.
 * Ornamen: atap gonjong, suntiang, songket, ukiran kaluak paku.
 * Aset: public/templates/minang-songket/ (gambar dari Figma AI, lihat docs/ASET.md).
 *
 * Label bahasa Minang perlu dicek penutur asli sebelum rilis.
 */
export default defineAdatTheme({
  id: "minang-songket",
  palette: {
    paper: "#f8efe2",
    ink: "#2c1410",
    muted: "#7a5a4c",
    accent: "#8e1b1b",
    gold: "#b38a2c",
    cream: "#fcf5ea",
    photoBg: "#efd9bf",
  },
  labels: {
    open: "Bukak Pintu",
    heroKicker: "Mahituang Hari",
    couple: "Marapulai jo Anak Daro",
    events: "Wakatu jo Tampek",
    story: "Kaba Cinto Kami",
    gifts: "Tando Kasiah",
    wishes: "Doa jo Ucapan",
    closingKicker: "Tarimo Kasih",
  },
  vars: {
    // Papan nama merah songket gelap, serasi dengan pintu ukir Minang
    "--plaque-top": "#5e1512",
    "--plaque-bottom": "#300a08",
    "--door-wall": "#1b0c08",
    // Suntiang melebar seperti kipas
    "--crown-h": "60px",
    "--mountain-scale-side": "1.7",
    "--mountain-shift-side": "-18%",
    // Lapisan depan di desktop memakai bagian bawah gambar (sawah/tepi danau), bukan ujung atap
    "--front-papan-pos": "bottom",
    // Gambar rumah gadang sudah penuh sampai bawah, lapisan depan cermin malah memotong rumahnya
    "--front-papan-display": "none",
  },
  sceneLook: "papan",
  heroArt: MinangCouple,
  heroArtScene: {
    vars: buildingBackdrop(0.5),
  },
  scene: {
    greeting: "Salamaik Datang",
    kicker: "Baralek Gadang",
  },
});
