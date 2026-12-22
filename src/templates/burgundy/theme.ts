import { defineIllustratedTheme } from "../illustrated/theme";

/** Palet Burgundy: kertas krem bersemu merah muda, teks anggur tua, aksen mawar pudar dan emas. */
export default defineIllustratedTheme({
  id: "burgundy",
  palette: {
    paper: "#f7efe9",
    ink: "#3d1f27",
    muted: "#7d5f64",
    accent: "#b07a82",
    gold: "#a8823e",
    cream: "#f9f2ed",
    photoBg: "#eedad6",
  },
  // Buket bingkai A berbentuk deretan mendatar, jadi dimiringkan dan digeser
  // sampai menempel di lengkung bingkai (sama seperti Dusty Rose).
  vars: {
    "--corner-right-scale": "0.86",
    "--cluster-top-rotate": "-52deg",
    "--cluster-top-translate": "6px 34px",
  },
});
