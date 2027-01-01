import { Mulish, Pinyon_Script, Playfair_Display } from "next/font/google";
import a from "../amplop/amplop.module.css";
import { ClosedEnvelope, envelopeScene, IconEnvelope, PocketFrame } from "../amplop/Scene";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Amplop Beludru: benang emas di dua kancing terurai, lalu amplop beludrunya terbuka. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Playfair_Display({ preload: false, subsets: ["latin"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/amplop-beludru";

/* eslint-disable @next/next/no-img-element */

/** Dari ikatan di kancing atas, dua kali melilit, sampai ujung yang bebas. */
const PATH = "M125 192.4A10.6 10.6 0 0 0 114.4 203V239A10.6 10.6 0 0 0 135.6 239V203A12 12 0 0 0 111.6 203V239A13.4 13.4 0 0 0 125 252.4C135 252.4 142 259 139.5 270S133.5 284 140 297";

const Rope = ({ d }: { d: string }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke="#1c2a3a" strokeOpacity=".28" strokeWidth="2.6" transform="translate(1.1 1.5)" />
    <path d={d} stroke="#80541a" strokeWidth="2.5" />
    <path d={d} stroke="#c8963f" strokeWidth="1.7" />
    <path d={d} stroke="#f7e0a4" strokeWidth="1.1" strokeDasharray=".5 1.5" />
  </g>
);

/** Benang terurai: topengnya memendek dari ujung yang bebas. */
const Thread = () => (
  <svg className={s.thread} viewBox="0 0 250 300" aria-hidden="true">
    <mask id="benang" maskUnits="userSpaceOnUse" x="90" y="180" width="70" height="130">
      <path className={s.unwind} d={PATH} pathLength={1} fill="none" stroke="#fff" strokeWidth="5" />
    </mask>
    <g mask="url(#benang)">
      <Rope d={PATH} />
    </g>
  </svg>
);

const Buttons = () => (
  <svg className={s.mark} viewBox="0 0 120 40" aria-hidden="true">
    <Rope d="M4 27C16 33 24 30 33 27.5 46 23 58 9 78 7.4A12.6 12.6 0 0 1 78 32.6C58 31 46 17 42 7.4H42A12.6 12.6 0 0 0 42 32.6C62 31 64 9 78 7.4M90 14C98 8 108 9 116 14" />
    <image href={`${DIR}/kancing.webp`} x="31" y="9" width="22" height="22" />
    <image href={`${DIR}/kancing.webp`} x="67" y="9" width="22" height="22" />
  </svg>
);

const Posy = () => <img className={`${a.posy} ${s.posy}`} src={`${DIR}/bunga.webp`} alt="" />;

const THEME: StageTheme = {
  manifest,
  className: `${a.theme} ${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Buka ikatannya",
  icon: <IconEnvelope />,
  scene: envelopeScene({
    dir: DIR,
    tie: <Thread />,
    flowers: <Posy />,
    corners: (
      <>
        <img className={`${a.corner} ${s.cornerTop}`} src={`${DIR}/sudut-atas.webp`} alt="" />
        <img className={`${a.corner} ${s.cornerBottom}`} src={`${DIR}/sudut-bawah.webp`} alt="" />
      </>
    ),
  }),
  frame: (
    <PocketFrame dir={DIR}>
      <Posy />
    </PocketFrame>
  ),
  ornament: <Buttons />,
  bandArt: null,
  giftArt: <img className={a.gift} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />,
  footerArt: <ClosedEnvelope dir={DIR} />,
  startDelay: 7600,
};

export default function AmplopBeludru(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
