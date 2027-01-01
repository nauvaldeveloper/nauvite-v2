import { Lora, Mulish, Pinyon_Script } from "next/font/google";
import a from "../amplop/amplop.module.css";
import { ClosedEnvelope, envelopeScene, IconEnvelope, PocketFrame } from "../amplop/Scene";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Amplop Taman: tali emas dan melatinya lepas, di balik tutupnya ada taman bunga. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Lora({ preload: false, subsets: ["latin"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/amplop-taman";

/* eslint-disable @next/next/no-img-element */

/** Talinya ditarik ke dua sisi dan hilang di balik amplop, sedangkan melatinya turun lalu menetap di saku. */
const Cord = () => (
  <>
    <span className={`${s.cord} ${s.cordLeft}`} aria-hidden="true">
      <img src={`${DIR}/tali.webp`} alt="" />
    </span>
    <span className={`${s.cord} ${s.cordRight}`} aria-hidden="true">
      <img src={`${DIR}/tali.webp`} alt="" />
    </span>
    <img className={s.corsage} src={`${DIR}/melati.webp`} alt="" />
  </>
);

const THEME: StageTheme = {
  manifest,
  className: `${a.theme} ${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Lepas talinya",
  icon: <IconEnvelope />,
  scene: envelopeScene({ dir: DIR, tie: <Cord />, flowers: null }),
  frame: (
    <PocketFrame dir={DIR}>
      <img className={s.pinned} src={`${DIR}/melati.webp`} alt="" loading="lazy" />
    </PocketFrame>
  ),
  ornament: <img className={s.mark} src={`${DIR}/melati.webp`} alt="" loading="lazy" />,
  bandArt: null,
  giftArt: <img className={a.gift} src={`${DIR}/utuh.webp`} alt="" loading="lazy" />,
  footerArt: <ClosedEnvelope dir={DIR} />,
  startDelay: 7200,
};

export default function AmplopTaman(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
