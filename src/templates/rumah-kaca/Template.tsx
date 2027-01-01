import { Alex_Brush, Gilda_Display, Mulish } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Rumah Kaca: pintu rumah kaca terbuka, lalu pandangan masuk sampai ke foto di dalam taman anggrek. */

const script = Alex_Brush({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Gilda_Display({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/rumah-kaca";

/* eslint-disable @next/next/no-img-element */

/** Bagian depan rumah kaca. Gambarnya berlubang di pintu, daun pintunya dua gambar terpisah di belakangnya. */
const Front = ({ lazy }: { lazy?: boolean }) => (
  <div className={`${b.plate} ${s.front}`} aria-hidden="true">
    <div className={s.doorway}>
      <img className={s.doorLeft} src={`${DIR}/pintu-kiri.webp`} alt="" loading={lazy ? "lazy" : undefined} />
      <img className={s.doorRight} src={`${DIR}/pintu-kanan.webp`} alt="" loading={lazy ? "lazy" : undefined} />
    </div>
    <img className={s.facade} src={`${DIR}/luar.webp`} alt="" loading={lazy ? "lazy" : undefined} fetchPriority={lazy ? undefined : "high"} />
  </div>
);

const Inside = ({ photo }: { photo: ReactNode }) => (
  <div className={s.inside}>
    <div className={s.garden} aria-hidden="true">
      <div className={b.plate}>
        <img src={`${DIR}/dalam.webp`} alt="" />
      </div>
      <div className={`${b.plate} ${b.mirror}`}>
        <img src={`${DIR}/dalam.webp`} alt="" />
      </div>
    </div>
    <div className={s.wash} aria-hidden="true" />
    <div className={s.arch}>
      <div className={s.photo}>{photo}</div>
      <img className={s.frame} src={`${DIR}/bingkai.webp`} alt="" />
    </div>
  </div>
);

const Butterflies = () => (
  <div className={s.butterflies} aria-hidden="true">
    {Array.from({ length: 7 }, (_, i) => (
      <span key={i}>
        <img src={`${DIR}/kupu.webp`} alt="" />
      </span>
    ))}
  </div>
);

const Petals = () => (
  <div className={s.petals} aria-hidden="true">
    {Array.from({ length: 10 }, (_, i) => (
      <i key={i} />
    ))}
  </div>
);

const IconDoor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 21V10a7 7 0 0 1 14 0v11M3 21h18M12 3v18M9.7 13.5v2M14.3 13.5v2" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  button: "Buka pintunya",
  icon: <IconDoor />,
  scene: (photo) => (
    <>
      <Inside photo={photo} />
      <Front />
      <Petals />
      <Butterflies />
    </>
  ),
  frame: <img className={s.frame} src={`${DIR}/bingkai.webp`} alt="" loading="lazy" />,
  ornament: <img className={s.mark} src={`${DIR}/hiasan.webp`} alt="" loading="lazy" />,
  bandArt: (
    <div className={s.bandArt} aria-hidden="true">
      <div className={b.plate}>
        <img src={`${DIR}/dalam.webp`} alt="" loading="lazy" />
      </div>
    </div>
  ),
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <Front lazy />
      <Petals />
    </div>
  ),
  startDelay: 7500,
};

export default function RumahKaca(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
