import { Marcellus, Mulish, Pinyon_Script } from "next/font/google";
import a from "../amplop/amplop.module.css";
import { ClosedEnvelope, envelopeScene, IconEnvelope, PocketFrame } from "../amplop/Scene";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Amplop Ukir: kertas berlubang motif kawung, dikunci medali berisi inisial mempelai. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Marcellus({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/amplop-ukir";

/* eslint-disable @next/next/no-img-element */

const Medal = ({ initials }: { initials: [string, string] }) => (
  <span className={s.medal} aria-hidden="true">
    <img src={`${DIR}/medali.webp`} alt="" />
    <svg viewBox="0 0 100 100">
      <text x="50" y="49" textAnchor="middle">
        {initials[0]}
        <tspan>&amp;</tspan>
        {initials[1]}
      </text>
    </svg>
    <img className={s.spray} src={`${DIR}/ranting.webp`} alt="" />
  </span>
);

/** Tiga bunga kawung. */
const Kawung = () => (
  <svg className={s.mark} viewBox="0 0 132 48" aria-hidden="true">
    {[24, 66, 108].map((x, i) => (
      <g key={x} transform={`translate(${x} 24) scale(${i === 1 ? 1 : 0.68})`}>
        {[45, 135, 225, 315].map((r) => (
          <path key={r} transform={`rotate(${r})`} d="M3.5 0Q12-9 23 0 12 9 3.5 0z" />
        ))}
        <circle r="2" />
      </g>
    ))}
  </svg>
);

const Posy = () => <img className={`${a.posy} ${s.posy}`} src={`${DIR}/bunga.webp`} alt="" />;

const THEME: StageTheme = {
  manifest,
  className: `${a.theme} ${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Buka amplopnya",
  icon: <IconEnvelope />,
  scene: envelopeScene({
    dir: DIR,
    onFlap: (initials) => <Medal initials={initials} />,
    flowers: <Posy />,
    corners: <img className={`${a.corner} ${s.corner}`} src={`${DIR}/bunga.webp`} alt="" />,
  }),
  frame: (
    <PocketFrame dir={DIR}>
      <Posy />
    </PocketFrame>
  ),
  ornament: <Kawung />,
  bandArt: null,
  giftArt: <img className={a.gift} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />,
  footerArt: <ClosedEnvelope dir={DIR} />,
  startDelay: 7000,
};

export default function AmplopUkir(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
