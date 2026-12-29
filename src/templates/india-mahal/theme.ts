import { defineAdatTheme } from "../adat/theme";
import { IndiaCouple } from "./couple";

/**
 * India Mahal: tema pernikahan India (Premium) di kerangka adat.
 * Kertas gading, teks marun tua, aksen merah muda rani dan emas. Pemandangan senja
 * dengan bukit Aravalli, istana batu merah muda di tepi kolam teratai, gajah berhias,
 * penari Kathak (kiri) dan pemain dhol (kanan), pintu istana hijau merak berukir emas,
 * bunga marigold dan melati.
 * Ornamen: kubah istana, teratai emas, lengkung jharokha, kisi jaali, ronce marigold.
 * Aset: public/templates/india-mahal/ (gambar dari Figma AI, lihat docs/ASET.md).
 *
 * Tulisan Dewanagari: Namaste, Shubh Vivah (pernikahan yang diberkahi), Dhanyavaad (terima kasih).
 */
export default defineAdatTheme({
  id: "india-mahal",
  palette: {
    paper: "#fbf3e6",
    ink: "#3a1226",
    muted: "#7a5560",
    accent: "#a81e57",
    gold: "#b0802a",
    cream: "#fdf4e6",
    photoBg: "#f5dccb",
  },
  labels: {
    open: "Buka Pintu Mahal",
    heroKicker: "Shubh Vivah",
    couple: "Kedua Mempelai",
    events: "Rangkaian Acara",
    story: "Kisah Kami",
    gifts: "Tanda Kasih",
    wishes: "Doa dan Ucapan",
    closingKicker: "Dhanyavaad",
  },
  vars: {
    // Papan nama merah muda rani, kontras dengan pintu hijau merak
    "--plaque-top": "#a31c55",
    "--plaque-bottom": "#5b0f35",
    "--door-wall": "#08251b",
    "--crown-h": "58px",
    "--mountain-scale-side": "1.9",
    "--mountain-shift-side": "-22%",
    // Gajah di lapisan bukit terpotong kalau lapisan depan cerminnya ikut tampil
    "--front-papan-display": "none",
    "--script-color": "#f0cf86",
    "--cluster-top": "-66px",
    "--event-title-pad": "44px",
    // HP: istana tampil utuh di bawah salam, foto mempelai muncul dari kolam teratai
    "--hero-top": "52px",
    "--hero-frame-gap": "min(38vw, 250px)",
    "--backdrop-hills-top": "134px",
    "--backdrop-hills-bottom": "auto",
    "--backdrop-hills-height": "min(53.4vw, 360px)",
    "--backdrop-hills-mask": "linear-gradient(180deg, #000 78%, transparent 100%)",
    "--backdrop-saturate": "0.95",
    "--backdrop-haze": "0.45",
    "--backdrop-mountain-display": "none",
  },
  sceneLook: "papan",
  heroArt: IndiaCouple,
  scene: {
    greeting: "Namaste",
    kicker: "Shubh Vivah",
  },
  aksaraLang: "hi",
  aksara: {
    greeting: "नमस्ते",
    hero: "शुभ विवाह",
    closing: "धन्यवाद",
  },
});
