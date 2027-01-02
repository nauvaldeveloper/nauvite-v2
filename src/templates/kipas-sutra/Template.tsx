import type { CSSProperties, ReactNode } from "react";
import { Marcellus, Mulish, Pinyon_Script } from "next/font/google";
import { resolveOptions } from "../options";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Kipas Sutra: kipas lukis mekar dari porosnya, lalu foto muncul di bingkai emas bulat. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Marcellus({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/kipas-sutra";
/** Jumlah bilah di bilah.webp. Tiap bilah dimampatkan saat kipas tertutup, persis lipatan kipas asli. */
const BLADES = 15;

/* eslint-disable @next/next/no-img-element */

const Scene = ({ photo }: { photo: ReactNode }) => (
  <div className={s.scene}>
    <div className={`${b.plate} ${s.cloth}`}>
      <img src={`${DIR}/kain.webp`} alt="" fetchPriority="high" />
    </div>
    <div className={s.rig}>
      <img className={s.shadowShut} src={`${DIR}/bayang-tutup.webp`} alt="" />
      <img className={s.shadow} src={`${DIR}/bayang.webp`} alt="" />
      <div className={s.tassel}>
        <img src={`${DIR}/rumbai.webp`} alt="" />
      </div>
      {Array.from({ length: BLADES }, (_, i) => (
        <i key={i} className={s.blade} style={{ "--i": i - (BLADES - 1) / 2, "--x": `${(i / (BLADES - 1)) * 100}%` } as CSSProperties} />
      ))}
      <img className={`${s.guard} ${s.guardLeft}`} src={`${DIR}/pelindung.webp`} alt="" />
      <img className={`${s.guard} ${s.guardRight}`} src={`${DIR}/pelindung.webp`} alt="" />
      <img className={s.pin} src={`${DIR}/poros.webp`} alt="" />
      <div className={s.ring}>
        <div className={s.photo}>{photo}</div>
        <img src={`${DIR}/cincin.webp`} alt="" />
      </div>
    </div>
    <img className={`${s.bouquet} ${s.left}`} src={`${DIR}/bunga-kiri.webp`} alt="" />
    <img className={`${s.bouquet} ${s.right}`} src={`${DIR}/bunga-kanan.webp`} alt="" />
    <div className={s.petals} aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  </div>
);

/** Aksara 囍 digambar sebagai garis, jadi tampil sama di semua HP. */
const Joy = () => (
  <svg className={s.joy} viewBox="0 0 132 48" aria-hidden="true">
    <path d="M0 24h34M98 24h34" strokeWidth="1" />
    <g transform="translate(44 4)">
      <path d="M0 5h44M4.500 12h35M0 25.500h44M11.500 0v12M32.500 0v12M7.500 20.500l1.700 4M15.500 20.500l-1.700 4M28.500 20.500l1.700 4M36.500 20.500l-1.700 4" />
      <path d="M5.500 15.500h12v4.500h-12zM26.500 15.500h12v4.500h-12zM4.500 30h14v9h-14zM25.500 30h14v9h-14z" />
    </g>
  </svg>
);

const SmallFan = () => <img className={s.smallFan} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />;

const IconFan = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 19 2.800 11.500a11.800 11.800 0 0 1 18.400 0zM12 19 7.500 8.200M12 19V7M12 19l4.500-10.800" />
  </svg>
);

const theme = (mark: ReactNode): StageTheme => ({
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Buka kipasnya",
  icon: <IconFan />,
  scene: (photo) => <Scene photo={photo} />,
  frame: (
    <>
      <img className={s.fanBack} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />
      <img className={s.ringFront} src={`${DIR}/cincin.webp`} alt="" loading="lazy" />
    </>
  ),
  ornament: mark,
  bandArt: null,
  giftArt: <SmallFan />,
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <img className={s.footerFan} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />
      <img className={`${s.footerFlower} ${s.left}`} src={`${DIR}/bunga-kiri.webp`} alt="" loading="lazy" />
      <img className={`${s.footerFlower} ${s.right}`} src={`${DIR}/bunga-kanan.webp`} alt="" loading="lazy" />
    </div>
  ),
  startDelay: 6400,
});

export default function KipasSutra(props: TemplateProps) {
  const o = resolveOptions(manifest, props.invitation.templateOptions, props.invitation.id);
  return <Stage {...props} theme={theme(o.mark === "kipas" ? <SmallFan /> : <Joy />)} />;
}
