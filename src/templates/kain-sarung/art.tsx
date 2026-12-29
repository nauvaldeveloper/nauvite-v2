import s from "./template.module.css";

/**
 * Semua gambar tema Kain Sarung: motif tenun kotak-kotak, songkok, masjid, bukit dari
 * kain sarung, layang-layang, dan awan. SVG buatan sendiri, warnanya dari variabel tema.
 */

/** Motif sarung: pita lebar dan garis tipis yang bersilang, ditambah serat tenun. */
export function PlaidDefs({ id, scale = 1, rotate = 0 }: { id: string; scale?: number; rotate?: number }) {
  return (
    <defs>
      <pattern id={`${id}-serat`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rotate}) scale(${scale})`}>
        <path d="M0 4L4 0M-1 1L1 -1M3 5L5 3" stroke="#fff" strokeOpacity="0.13" strokeWidth="0.9" />
        <path d="M0 0h4" stroke="#000" strokeOpacity="0.1" strokeWidth="0.6" />
      </pattern>
      <pattern id={id} width="112" height="112" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rotate}) scale(${scale})`}>
        <rect width="112" height="112" className={s.plBase} />
        {/* Pita lebar: bagian yang bersilang jadi lebih gelap, seperti tenunan asli. */}
        <rect width="40" height="112" className={s.plDark} />
        <rect width="112" height="40" className={s.plDark} />
        <rect x="66" width="18" height="112" className={s.plSoft} />
        <rect y="66" width="112" height="18" className={s.plSoft} />
        {[46, 104].map((p) => (
          <g key={p} className={s.plGold}>
            <rect x={p} width="1.8" height="112" />
            <rect y={p} width="112" height="1.8" />
          </g>
        ))}
        {[18, 22, 74].map((p) => (
          <g key={p} className={s.plCream}>
            <rect x={p} width="1" height="112" />
            <rect y={p} width="112" height="1" />
          </g>
        ))}
        <rect x="95" width="4" height="112" className={s.plAccent} />
        <rect y="95" width="112" height="4" className={s.plAccent} />
      </pattern>
    </defs>
  );
}

/** Bidang kain sarung selebar wadahnya. */
export function Cloth({ id, className, scale }: { id: string; className?: string; scale?: number }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <PlaidDefs id={id} scale={scale} />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <rect width="100%" height="100%" fill={`url(#${id}-serat)`} />
    </svg>
  );
}

/** Tumpal: deretan segitiga pucuk rebung di kepala kain. Dipasang tegak di tepi kain atau mendatar sebagai pembatas. */
export function Tumpal({ id, className, vertical = false }: { id: string; className?: string; vertical?: boolean }) {
  const cell = (
    <>
      <path className={s.tpA} d="M0 26L13 0L26 26Z" />
      <path className={s.tpB} d="M5.5 26L13 10L20.5 26Z" />
      <path className={s.tpC} d="M10 26L13 18.5L16 26Z" />
    </>
  );
  return (
    <svg className={className} width={vertical ? 30 : "100%"} height={vertical ? "100%" : 30} aria-hidden="true">
      <defs>
        <pattern id={id} width={vertical ? 30 : 26} height={vertical ? 26 : 30} patternUnits="userSpaceOnUse">
          {vertical ? <g transform="translate(30 0) rotate(90)">{cell}</g> : cell}
          <path className={s.tpLine} d={vertical ? "M2 0V26" : "M0 28H26"} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Songkok beludru hitam dengan sulaman emas. */
export function Songkok({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 78" aria-hidden="true">
      <defs>
        <linearGradient id="ks-beludru" x1="0" x2="1">
          <stop offset="0" stopColor="#0d0d12" />
          <stop offset="0.32" stopColor="#3b3a45" />
          <stop offset="0.6" stopColor="#1b1a21" />
          <stop offset="1" stopColor="#08080b" />
        </linearGradient>
      </defs>
      <path d="M12 62C16 42 20 26 25 15C50 5 82 5 107 15C112 26 116 42 120 62C90 76 42 76 12 62Z" fill="url(#ks-beludru)" />
      <path d="M25 15C50 5 82 5 107 15C84 24 48 24 25 15Z" fill="#2c2b34" />
      <path d="M31 14.6C52 9 80 9 101 14.6" stroke="#55535f" strokeWidth="1.2" fill="none" />
      <path className={s.gold} d="M14.6 53C44 66 88 66 117.4 53" fill="none" strokeWidth="1.6" />
      <path className={s.gold} d="M12.6 60C43 73.5 89 73.5 119.4 60" fill="none" strokeWidth="1.6" />
      <g className={s.goldFill}>
        {[24, 38, 52, 66, 80, 94, 108].map((x) => {
          const y = 66.2 - ((x - 66) / 52) ** 2 * 9;
          return <path key={x} d={`M${x} ${y - 4}l3.6 4l-3.6 4l-3.6 -4Z`} />;
        })}
      </g>
    </svg>
  );
}

/** Bulan sabit dan bintang, hiasan judul bagian. */
export function Crescent({ className }: { className?: string }) {
  return (
    <svg className={`${s.crescent} ${className ?? ""}`} viewBox="0 0 88 34" aria-hidden="true">
      <path className={s.gold} d="M2 17H26M62 17H86" fill="none" strokeWidth="1.5" />
      <path className={s.goldFill} d="M26 13.5l3.5 3.5l-3.5 3.5l-3.5 -3.5ZM62 13.5l3.5 3.5l-3.5 3.5l-3.5 -3.5Z" />
      <path className={s.goldFill} d="M50.5 5A13 13 0 1 0 50.5 29A10.4 10.4 0 1 1 50.5 5Z" />
      <path className={s.goldFill} d="M49 11.4l1.6 3.7l4 .4l-3 2.7l.9 3.9l-3.5 -2.1l-3.5 2.1l.9 -3.9l-3 -2.7l4 -.4Z" />
    </svg>
  );
}

/** Gerbang masjid: kubah dan sayapnya memakai kain sarung. Lubang tengahnya diisi foto lewat CSS. */
export function Mosque({ id, className }: { id: string; className?: string }) {
  const minaret = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <path className={s.wall} d="M-13 470V196H13V470Z" />
      <path className={s.wallShade} d="M3 470V196H13V470Z" />
      <path className={s.wall} d="M-19 196V184H19V196Z" />
      <path className={s.wallShade} d="M-10 184V150H10V184Z" />
      <path className={s.window} d="M-5 184V165A5 6 0 0 1 5 165V184Z" />
      <path className={s.wall} d="M-15 150V141H15V150Z" />
      <path fill={`url(#${id})`} d="M-12 141C-15 122 -4 116 0 100C4 116 15 122 12 141Z" />
      <path className={s.gold} d="M0 100V88" strokeWidth="2" />
      <circle className={s.goldFill} cy="86" r="3" />
      <path className={s.window} d="M-4.5 268V240A4.5 5.5 0 0 1 4.5 240V268ZM-4.5 350V322A4.5 5.5 0 0 1 4.5 322V350Z" />
    </g>
  );
  return (
    <svg className={className} viewBox="0 0 360 470" aria-hidden="true">
      <PlaidDefs id={id} scale={0.34} />
      {minaret(24)}
      {minaret(336)}
      {/* Kubah utama */}
      <path className={s.gold} d="M180 30V8" strokeWidth="2.6" />
      <path className={s.goldFill} d="M185 -1A9 9 0 1 0 185 15A7.3 7.3 0 1 1 185 -1Z" transform="translate(-2 2)" />
      <path fill={`url(#${id})`} d="M96 128C84 86 146 74 180 28C214 74 276 86 264 128Z" />
      <path className={s.domeShade} d="M180 28C214 74 276 86 264 128H214C222 92 204 66 180 28Z" />
      <path className={s.domeLight} d="M118 116C116 96 142 84 160 66C146 88 134 98 132 118Z" />
      <path className={s.goldFill} d="M90 128H270V135H90Z" />
      {/* Badan bangunan */}
      <path className={s.wall} d="M46 470V166H314V470Z" />
      <path className={s.wall} d="M84 166V135H276V166Z" />
      <path className={s.wallShade} d="M46 166H314V174H46Z" />
      <path className={s.crenel} d={Array.from({ length: 14 }, (_, i) => `M${50 + i * 19.2} 166v-6l5 -6l5 6v6Z`).join("")} />
      {/* Bingkai gerbang: lengkung lancip, sama dengan mask foto di CSS. */}
      <path className={s.archOuter} d="M62 470V292C62 236 118 214 180 170C242 214 298 236 298 292V470Z" />
      <path className={s.archInner} d="M72 470V296C72 246 124 224 180 184C236 224 288 246 288 296V470Z" />
      <g className={s.goldFill}>
        <path d="M70 200l7 7l-7 7l-7 -7ZM290 200l7 7l-7 7l-7 -7Z" />
        <path d="M92 188l4 4l-4 4l-4 -4ZM268 188l4 4l-4 4l-4 -4Z" />
      </g>
    </svg>
  );
}

/** Bukit dari kain sarung, dijahit berlapis. `night` untuk penutup. */
export function Hills({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true">
      <PlaidDefs id={`${id}a`} scale={0.42} rotate={-7} />
      <PlaidDefs id={`${id}b`} scale={0.62} rotate={9} />
      <path fill={`url(#${id}a)`} d="M0 62C52 22 104 30 158 58C222 90 300 20 400 44V170H0Z" />
      <path className={s.hillVeil} d="M0 62C52 22 104 30 158 58C222 90 300 20 400 44V170H0Z" />
      <path className={s.stitch} d="M0 69C52 29 104 37 158 65C222 97 300 27 400 51" />
      <path fill={`url(#${id}b)`} d="M0 118C70 84 126 100 190 116C262 134 320 88 400 98V170H0Z" />
      <path className={s.stitch} d="M0 125C70 91 126 107 190 123C262 141 320 95 400 105" />
    </svg>
  );
}

/** Layang-layang dengan ekor pita. */
export function Kite({ className, tone = "a" }: { className?: string; tone?: "a" | "b" | "c" }) {
  return (
    <svg className={`${s.kite} ${className ?? ""}`} data-tone={tone} viewBox="0 0 90 190" aria-hidden="true">
      <path className={s.kiteTail} d="M45 92C58 108 30 120 44 138C56 154 34 164 42 186" />
      <g className={s.kiteBow}>
        <path d="M44 138l-10 -6v11ZM44 138l10 -5v11ZM42 170l-9 -5v10ZM42 170l9 -5v10Z" />
      </g>
      <path className={s.kiteA} d="M45 2L6 44L45 94Z" />
      <path className={s.kiteB} d="M45 2L84 44L45 94Z" />
      <path className={s.kiteC} d="M45 2L25.5 23L45 44L64.5 23ZM6 44H45V94Z" />
      <path className={s.kiteRod} d="M45 2V94M6 44C30 36 60 36 84 44" />
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg className={`${s.cloud} ${className ?? ""}`} viewBox="0 0 150 52" aria-hidden="true">
      <path className={s.cloudBack} d="M18 50C4 50 0 34 14 30C12 14 34 8 44 18C52 2 82 2 90 18C104 8 124 18 122 32C140 32 146 50 128 50Z" />
      <path className={s.cloudFront} d="M34 52C22 52 20 40 32 38C32 26 50 24 56 32C64 22 84 24 88 36C100 32 110 42 102 52Z" />
    </svg>
  );
}
