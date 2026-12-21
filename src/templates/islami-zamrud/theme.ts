import { defineAdatTheme } from "../adat/theme";

/**
 * Islami Zamrud: tema Premium bernuansa Islami di kerangka adat.
 * Kertas krem, teks hijau tua, aksen hijau zamrud dan emas. Pemandangan fajar dengan
 * bulan sabit, bukit berkabut berkubah jauh, masjid putih berkubah hijau dengan kolam,
 * sepasang lentera kuningan (tanpa tokoh manusia), pintu kayu berpola bintang delapan,
 * mawar putih dan blush, melati, kain hijau bersulam emas.
 * Ornamen: kubah, bulan sabit, bintang delapan, lentera gantung.
 * Aset: public/templates/islami-zamrud/ (gambar dari Figma AI, lihat docs/ASET.md).
 *
 * Tulisan Arab kecil di atas judul sebaiknya dicek ustadz/penutur sebelum rilis.
 */
export default defineAdatTheme({
  id: "islami-zamrud",
  palette: {
    paper: "#f5f1e6",
    ink: "#13261d",
    muted: "#5b6a5f",
    accent: "#1d5a43",
    gold: "#b08a35",
    cream: "#fbf8ef",
    photoBg: "#e2e5d3",
  },
  labels: {
    open: "Buka Undangan",
    heroKicker: "Menuju Hari Bahagia",
    couple: "Kedua Mempelai",
    events: "Akad dan Walimah",
    story: "Kisah Kami",
    gifts: "Tanda Kasih",
    wishes: "Doa dan Ucapan",
    closingKicker: "Jazakumullahu Khairan",
  },
  aksara: {
    couple: "زَوْجَانِ",
    wishes: "بَارَكَ اللهُ لَكُمَا",
    closing: "جَزَاكُمُ اللهُ خَيْرًا",
  },
  vars: {
    // Papan nama hijau zamrud gelap, serasi dengan pintu kayu berpola bintang
    "--plaque-top": "#1b4d3a",
    "--plaque-bottom": "#0a2419",
    "--door-wall": "#0c1a13",
    "--crown-h": "58px",
    "--mountain-scale-side": "1.9",
    "--mountain-shift-side": "-22%",
    // Gambar masjid sudah penuh sampai bawah; lapisan depan cermin malah memotong masjidnya di desktop
    "--front-papan-display": "none",
    // Mawar di gambar buket letaknya agak ke bawah, jadi buket di sudut kartu dinaikkan agar tidak menutup judul acara
    "--cluster-top": "-50px",
  },
  sceneLook: "papan",
  scene: {
    greeting: "Assalamu'alaikum",
    kicker: "Walimatul 'Ursy",
  },
});
