import { defineIllustratedTheme } from "../illustrated/theme";

/** Palet Melati Putih: kertas gading hangat, teks hijau tua, aksen hijau daun dan emas. */
export default defineIllustratedTheme({
  id: "melati-putih",
  palette: {
    paper: "#f6f2e8",
    ink: "#23362b",
    muted: "#66705f",
    accent: "#9db394",
    gold: "#a8894a",
    cream: "#f8f5ec",
    photoBg: "#e8e6d8",
  },
  // Buket bingkai A berbentuk deretan mendatar, jadi dimiringkan dan digeser
  // sampai menempel di lengkung bingkai (sama seperti Dusty Rose dan Dusty Blue).
  vars: {
    "--corner-right-scale": "0.86",
    "--cluster-top-rotate": "-52deg",
    "--cluster-top-translate": "6px 34px",
  },
});
