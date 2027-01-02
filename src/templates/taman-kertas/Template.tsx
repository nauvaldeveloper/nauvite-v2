import type { ReactNode } from "react";
import { Cormorant_Garamond, Mulish, Pinyon_Script } from "next/font/google";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Taman Kertas: gerbang kertas terbuka ke dalam, foto muncul di balik lima lapis guntingan. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Cormorant_Garamond({ preload: false, subsets: ["latin"], weight: ["500", "600"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/taman-kertas";

/* eslint-disable @next/next/no-img-element */

const Scene = ({ photo }: { photo: ReactNode }) => (
  <div className={s.scene}>
    <div className={b.plate}>
      <div className={s.photo}>{photo}</div>
      <div className={s.gate}>
        <img className={s.doorLeft} src={`${DIR}/pintu-kiri.webp`} alt="" />
        <img className={s.doorRight} src={`${DIR}/pintu-kanan.webp`} alt="" />
      </div>
      {[5, 4, 3, 2, 1].map((n) => (
        <img key={n} className={`${s.sheet} ${s[`sheet${n}`]}`} src={`${DIR}/lapis${n}.webp`} alt="" fetchPriority={n === 1 ? "high" : undefined} />
      ))}
      <img className={s.twig} src={`${DIR}/ranting-atas.webp`} alt="" />
      <span className={`${s.hill} ${s.hill1}`} />
      <img className={`${s.cluster} ${s.clusterLeft}`} src={`${DIR}/rumpun-kiri.webp`} alt="" />
      <img className={`${s.cluster} ${s.clusterRight}`} src={`${DIR}/rumpun-kanan.webp`} alt="" />
      <span className={`${s.hill} ${s.hill2}`} />
    </div>
    <span className={s.ground} />
  </div>
);

const Garland = () => <img className={s.garland} src={`${DIR}/karangan.webp`} alt="" loading="lazy" />;

const IconGate = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M5 20.500V10a7 7 0 0 1 14 0v10.500zM12 3v17.500M10 13v1.500M14 13v1.500" />
  </svg>
);

const theme: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Buka gerbangnya",
  icon: <IconGate />,
  scene: (photo) => <Scene photo={photo} />,
  frame: (
    <>
      <span className={s.arch} />
      <img className={s.portraitLeft} src={`${DIR}/rumpun-kiri.webp`} alt="" loading="lazy" />
      <img className={s.portraitRight} src={`${DIR}/bunga-kuning.webp`} alt="" loading="lazy" />
    </>
  ),
  ornament: <Garland />,
  bandArt: (
    <>
      <span className={`${s.cut} ${s.cutTop}`} aria-hidden="true" />
      <span className={`${s.cut} ${s.cutBottom}`} aria-hidden="true" />
    </>
  ),
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <span className={s.footerCut} />
      <div className={s.footerGate}>
        <span />
        <img src={`${DIR}/pintu-kiri.webp`} alt="" loading="lazy" />
        <img src={`${DIR}/pintu-kanan.webp`} alt="" loading="lazy" />
      </div>
      <img className={`${s.footerFlower} ${s.footerLeft}`} src={`${DIR}/rumpun-kiri.webp`} alt="" loading="lazy" />
      <img className={`${s.footerFlower} ${s.footerRight}`} src={`${DIR}/rumpun-kanan.webp`} alt="" loading="lazy" />
      <span className={s.footerHill} />
    </div>
  ),
  startDelay: 5600,
};

export default function TamanKertas(props: TemplateProps) {
  return <Stage {...props} theme={theme} />;
}
