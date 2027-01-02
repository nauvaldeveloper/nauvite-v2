import { Alex_Brush, Cormorant_Garamond, Mulish } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { Backdrop, Frame, Framed, Scenery } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Kupu Biru: kupu-kupu yang menutupi foto terbang semua, meninggalkan foto di dalam rangkaian hydrangea. */

const script = Alex_Brush({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Cormorant_Garamond({ preload: false, subsets: ["latin"], weight: ["500", "600"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/kupu-biru";

/* eslint-disable @next/next/no-img-element */

/** Kupu-kupu ditebar memutar dari tengah supaya merata menutupi fotonya. */
const SWARM = Array.from({ length: 34 }, (_, i) => {
  const angle = i * 2.39996;
  const reach = Math.sqrt((i + 0.5) / 34);
  const fly = angle + Math.sin(i * 1.7) * 0.5;
  return {
    src: `${DIR}/kupu-${(i % 9) + 1}.webp`,
    style: {
      "--x": `${(50 + Math.cos(angle) * reach * 45).toFixed(1)}%`,
      "--y": `${(50 + Math.sin(angle) * reach * 47).toFixed(1)}%`,
      "--w": `${34 + ((i * 7) % 12)}%`,
      "--r": `${((i * 47) % 90) - 45}deg`,
      "--tx": `${(Math.cos(fly) * 120).toFixed(0)}vw`,
      "--ty": `${(Math.sin(fly) * 62 - 34).toFixed(0)}svh`,
      "--tr": `${((i * 61) % 160) - 80}deg`,
      "--d": `${(0.15 + (1 - reach) * 1.1 + ((i * 3) % 5) * 0.06).toFixed(2)}s`,
      "--f": `${(0.9 + ((i * 5) % 7) * 0.16).toFixed(2)}s`,
      "--fd": `-${((i * 3) % 10) / 10}s`,
    } as CSSProperties,
  };
});

const Swarm = () => (
  <div className={s.swarm} aria-hidden="true">
    {SWARM.map((m, i) => (
      <span key={i} style={m.style}>
        <img src={m.src} alt="" />
      </span>
    ))}
  </div>
);

const Visitors = () => (
  <div className={s.visitors} aria-hidden="true">
    {[3, 1, 6, 9].map((n) => (
      <span key={n}>
        <img src={`${DIR}/kupu-${n}.webp`} alt="" />
      </span>
    ))}
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 8v9M12 9c-2-4-8-5-8-2 0 3 2 5 5 5-3 0-4 2-3 4s5 2 6-2M12 9c2-4 8-5 8-2 0 3-2 5-5 5 3 0 4 2 3 4s-5 2-6-2" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  button: "Buka undangan",
  icon: <Icon />,
  scene: (photo: ReactNode) => (
    <>
      <Scenery src={`${DIR}/taman.webp`} className={s.garden} />
      <div className={s.wreath}>
        <Framed photo={photo} src={`${DIR}/bingkai.webp`}>
          <span className={s.veil} aria-hidden="true" />
          <Swarm />
          <Visitors />
        </Framed>
      </div>
    </>
  ),
  frame: <Frame src={`${DIR}/bingkai.webp`} />,
  ornament: (
    <span className={s.mark}>
      <img src={`${DIR}/kupu-5.webp`} alt="" loading="lazy" />
      <img src={`${DIR}/kupu-3.webp`} alt="" loading="lazy" />
      <img src={`${DIR}/kupu-1.webp`} alt="" loading="lazy" />
    </span>
  ),
  bandArt: <Backdrop kind="band" src={`${DIR}/taman.webp`} />,
  footerArt: (
    <>
      <Backdrop kind="footer" src={`${DIR}/taman.webp`} />
      <Visitors />
    </>
  ),
  startDelay: 6200,
};

export default function KupuBiru(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
