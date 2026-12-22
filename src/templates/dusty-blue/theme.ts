import { defineIllustratedTheme } from "../illustrated/theme";

/** Palet Dusty Blue: kertas putih kebiruan, teks biru tinta, aksen biru pudar dan champagne. */
export default defineIllustratedTheme({
  id: "dusty-blue",
  palette: {
    paper: "#f2f3f1",
    ink: "#2c3a4d",
    muted: "#677486",
    accent: "#8ea5bd",
    gold: "#9c8866",
    cream: "#f6f6f3",
    photoBg: "#e1e7ec",
  },
  // Buket bingkai A berbentuk deretan mendatar (seperti Dusty Rose), jadi dimiringkan
  // dan digeser sampai menempel di lengkung bingkai.
  vars: {
    "--corner-right-scale": "0.86",
    "--cluster-top-rotate": "-52deg",
    "--cluster-top-translate": "6px 34px",
  },
});
