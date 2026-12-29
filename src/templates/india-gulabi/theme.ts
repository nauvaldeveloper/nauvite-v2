import { defineAdatTheme } from "../adat/theme";
import { GulabiCouple } from "./couple";
import { GulabiCover } from "./cover";

/**
 * India Gulabi: saudara India Mahal untuk pernikahan India Islami (Premium), di kerangka adat.
 * "Gulabi" berarti merah muda. Sampulnya bukan pintu, tapi lingkaran bunga dan paviliun (cover.tsx).
 * Istana di halaman pertama sama dengan India Mahal.
 * Aset: public/templates/india-gulabi/ (gambar dari Figma AI, lihat docs/ASET.md).
 *
 * Tulisan Urdu: Nikah Mubarak (selamat menikah, semoga diberkahi).
 */
export default defineAdatTheme({
  id: "india-gulabi",
  palette: {
    paper: "#fcf1eb",
    ink: "#4a1230",
    muted: "#85616d",
    accent: "#c2185b",
    gold: "#a8783a",
    cream: "#fff5ef",
    photoBg: "#f7dcd9",
  },
  labels: {
    open: "Buka Undangan",
    heroKicker: "Nikah Mubarak",
    couple: "Kedua Mempelai",
    events: "Rangkaian Acara",
    story: "Kisah Kami",
    gifts: "Tanda Kasih",
    wishes: "Doa dan Ucapan",
    closingKicker: "Jazakumullahu Khairan",
  },
  vars: {
    "--mountain-scale-side": "1.9",
    "--mountain-shift-side": "-22%",
    "--front-papan-display": "none",
    "--crown-h": "58px",
    // HP: istana utuh di bawah salam, pengantin berdiri di depan kolam (sama dengan India Mahal)
    "--hero-top": "52px",
    "--hero-frame-gap": "min(38vw, 250px)",
    "--backdrop-hills-top": "134px",
    "--backdrop-hills-bottom": "auto",
    "--backdrop-hills-height": "min(53.4vw, 360px)",
    "--backdrop-hills-mask": "linear-gradient(180deg, #000 78%, transparent 100%)",
    "--backdrop-saturate": "0.85",
    "--backdrop-haze": "0.6",
    "--backdrop-mountain-display": "none",
  },
  sceneLook: "papan",
  heroArt: GulabiCouple,
  cover: GulabiCover,
  scene: {
    greeting: "Assalamu'alaikum",
    kicker: "Undangan Pernikahan",
  },
  aksaraLang: "ur",
  aksara: {
    greeting: "نکاح مبارک",
    hero: "نکاح مبارک",
  },
});
