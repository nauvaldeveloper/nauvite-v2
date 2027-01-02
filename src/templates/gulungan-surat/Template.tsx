import type { ReactNode } from "react";
import { Cinzel, Mulish, Pinyon_Script } from "next/font/google";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Gulungan Surat: gulungan naik, terbuka ke bawah, lalu seluruh isi undangan tertulis di perkamen yang sama. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Cinzel({ preload: false, subsets: ["latin"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/gulungan-surat";

/* eslint-disable @next/next/no-img-element */

const Tie = ({ initials, lazy }: { initials: [string, string]; lazy?: boolean }) => (
  <>
    <img src={`${DIR}/ikat.webp`} alt="" loading={lazy ? "lazy" : undefined} />
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <text x="50" y="50" textAnchor="middle" dominantBaseline="central">
        {initials[0]}
        <tspan>&amp;</tspan>
        {initials[1]}
      </text>
    </svg>
  </>
);

const Scene = ({ photo, initials }: { photo: ReactNode; initials: [string, string] }) => (
  <div className={s.scene}>
    <div className={s.rig}>
      {/* Kertasnya diam di tempat; yang turun adalah jendelanya, mengikuti gulungan bawah */}
      <div className={s.window}>
        <div className={s.paper}>
          <div className={s.photo}>{photo}</div>
          <span className={s.line} />
        </div>
      </div>
      <img className={s.rod} src={`${DIR}/tangkai.webp`} alt="" />
      <div className={s.roll}>
        <img src={`${DIR}/gulung.webp`} alt="" fetchPriority="high" />
      </div>
      <img className={`${s.posy} ${s.left}`} src={`${DIR}/bunga-kiri.webp`} alt="" />
      <img className={`${s.posy} ${s.right}`} src={`${DIR}/bunga-kanan.webp`} alt="" />
      <div className={s.tie}>
        <Tie initials={initials} />
      </div>
    </div>
  </div>
);

const Spray = () => <img className={s.spray} src={`${DIR}/ranting.webp`} alt="" loading="lazy" />;

const IconScroll = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M7 5.500v11.800M17 5.500v11.800M9.800 9.500h4.400M9.800 12.500h4.400" />
    <rect x="4" y="3" width="16" height="3.400" rx="1.700" />
    <rect x="4" y="17" width="16" height="3.800" rx="1.900" />
  </svg>
);

const theme: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Buka gulungannya",
  icon: <IconScroll />,
  scene: (photo, initials) => <Scene photo={photo} initials={initials} />,
  frame: (
    <>
      <img className={`${s.portraitRod} ${s.portraitTop}`} src={`${DIR}/tangkai.webp`} alt="" loading="lazy" />
      <img className={`${s.portraitRod} ${s.portraitBottom}`} src={`${DIR}/tangkai.webp`} alt="" loading="lazy" />
      <img className={s.portraitFlower} src={`${DIR}/bunga-kiri.webp`} alt="" loading="lazy" />
    </>
  ),
  ornament: <Spray />,
  bandArt: null,
  footerArt: (initials) => (
    <div className={s.footerArt} aria-hidden="true">
      <img className={s.footerRoll} src={`${DIR}/gulung.webp`} alt="" loading="lazy" />
      <div className={s.footerTie}>
        <Tie initials={initials} lazy />
      </div>
    </div>
  ),
  startDelay: 6800,
};

export default function GulunganSurat(props: TemplateProps) {
  return <Stage {...props} theme={theme} />;
}
