import { Alex_Brush, Gilda_Display, Mulish } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Malam Teratai: kuncup di tengah kolam mekar dan memperlihatkan foto pasangan. */

const script = Alex_Brush({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Gilda_Display({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/malam-teratai";

/* eslint-disable @next/next/no-img-element */

/** Nyala lilin di gambar kolam: letak (persen) dan besarnya. */
const FLAMES = [
  [10.2, 91.3, 1],
  [85.4, 79.4, 0.9],
  [10.8, 63.5, 0.5],
  [93.1, 62.6, 0.5],
  [67.9, 56.3, 0.42],
  [28.5, 54.5, 0.38],
  [90.7, 53.8, 0.34],
] as const;

const Pond = ({ bud, lazy }: { bud?: boolean; lazy?: boolean }) => (
  <div className={`${b.plate} ${s.pond}`} aria-hidden="true">
    <img src={`${DIR}/kolam.webp`} alt="" loading={lazy ? "lazy" : undefined} fetchPriority={lazy ? undefined : "high"} />
    <div className={s.water}>
      <img src={`${DIR}/kolam.webp`} alt="" loading={lazy ? "lazy" : undefined} />
    </div>
    {bud ? (
      <>
        <img className={s.bud} src={`${DIR}/kuncup.webp`} alt="" />
        <span className={s.budLight} />
      </>
    ) : null}
    {FLAMES.map(([x, y, size], i) => (
      <i key={i} className={s.flame} style={{ "--x": `${x}%`, "--y": `${y}%`, "--s": size, "--d": `${-i * 0.7}s` } as CSSProperties} />
    ))}
  </div>
);

const Fireflies = () => (
  <div className={s.fireflies} aria-hidden="true">
    {Array.from({ length: 14 }, (_, i) => (
      <i key={i} />
    ))}
  </div>
);

/** Satu kelopak: sudut, panjang, dan pendeknya (kelopak yang menghadap ke depan terlihat lebih pendek). */
type Petal = [angle: number, length: number, squash: number, back?: boolean];

/** Urutannya dari yang paling belakang. */
const BACK: Petal[] = [
  [-88, 0.92, 0.82, true],
  [88, 0.92, 0.82, true],
  [-64, 1.06, 0.95, true],
  [64, 1.06, 0.95, true],
  [-39, 1.16, 1, true],
  [39, 1.16, 1, true],
  [-13, 1.24, 1, true],
  [13, 1.24, 1, true],
  [-76, 0.84, 0.9],
  [76, 0.84, 0.9],
  [-52, 0.96, 0.95],
  [52, 0.96, 0.95],
  [-27, 1.06, 1],
  [27, 1.06, 1],
];
const FRONT: Petal[] = [
  [-84, 0.72, 0.62],
  [84, 0.72, 0.62],
  [-58, 0.62, 0.7],
  [58, 0.62, 0.7],
  [-30, 0.5, 0.72],
  [30, 0.5, 0.72],
  [0, 0.42, 0.74],
];

const Petals = ({ petals, offset }: { petals: Petal[]; offset: number }) =>
  petals.map(([angle, length, squash, back], i) => (
    <span
      key={i}
      className={s.petal}
      style={{ "--a": `${angle}deg`, "--c": `${angle * 0.16}deg`, "--l": length, "--q": squash, "--i": offset + Math.floor(i / 2) } as CSSProperties}
    >
      <img src={`${DIR}/kelopak${back ? "-belakang" : ""}.webp`} alt="" />
    </span>
  ));

const Flower = ({ photo }: { photo: ReactNode }) => (
  <div className={s.flower}>
    <div className={s.halo} aria-hidden="true" />
    <div aria-hidden="true">
      <Petals petals={BACK} offset={0} />
    </div>
    <div className={s.photo}>{photo}</div>
    <div aria-hidden="true">
      <Petals petals={FRONT} offset={3} />
    </div>
  </div>
);

const Leaves = ({ lazy }: { lazy?: boolean }) => <img className={s.leaves} src={`${DIR}/rumpun.webp`} alt="" loading={lazy ? "lazy" : undefined} />;

const IconLotus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4c2.6 2.6 3.9 5.4 3.9 8.2S14.6 17.7 12 19c-2.6-1.3-3.9-4-3.9-6.8S9.4 6.6 12 4Z" />
    <path d="M8.2 9.8C6 9 4.2 9 2.5 9.5c.3 5 3.8 9 9.5 9.5 5.7-.5 9.2-4.5 9.5-9.5-1.7-.5-3.5-.5-5.7.3" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "stack",
  and: "&",
  button: "Mekarkan bunganya",
  icon: <IconLotus />,
  scene: (photo) => (
    <>
      <div className={`${b.plate} ${b.mirror}`} aria-hidden="true">
        <img src={`${DIR}/kolam.webp`} alt="" />
      </div>
      <Pond bud />
      <Flower photo={photo} />
      <Leaves />
      <Fireflies />
    </>
  ),
  frame: <img className={s.portraitLotus} src={`${DIR}/hiasan.webp`} alt="" loading="lazy" />,
  ornament: <img className={s.mark} src={`${DIR}/hiasan.webp`} alt="" loading="lazy" />,
  bandArt: (
    <div className={s.bandArt} aria-hidden="true">
      <Pond lazy />
      <Fireflies />
    </div>
  ),
  giftArt: <img className={s.candle} src={`${DIR}/lilin.webp`} alt="" loading="lazy" />,
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <Pond lazy />
      <Leaves lazy />
      <Fireflies />
    </div>
  ),
  startDelay: 7500,
};

export default function MalamTeratai(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
