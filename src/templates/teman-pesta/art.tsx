import type { CSSProperties, ReactNode } from "react";
import { DotBow, FriendBody, Paw, type Kind } from "./friends";
import s from "./template.module.css";

/** Dunia tiap karakter, kue ulang tahun, dan hiasannya. SVG buatan sendiri. */

const STAR = "M0 -10L2.9 -3.6L9.8 -3L4.6 1.6L6.2 8.4L0 4.8L-6.2 8.4L-4.6 1.6L-9.8 -3L-2.9 -3.6Z";
const HEART = "M0 8C-14 -1 -10 -11 -4 -10C-1.6 -9.6 0 -7 0 -6C0 -7 1.6 -9.6 4 -10C10 -11 14 -1 0 8Z";

/** `stiker`: panggung untuk gambar milik klien sendiri, tanpa karakter bawaan. */
export type Scene = Kind | "stiker";
/** Alamat gambar klien: sebelum dan sesudah lilin ditiup. */
export type Stickers = { cover?: string; party?: string };

const at = (x: number, y: number, k = 1, r = 0) => `translate(${x} ${y}) rotate(${r}) scale(${k})`;

const Lolly = ({ x, y, k = 1, a, b }: { x: number; y: number; k?: number; a: string; b: string }) => (
  <g transform={at(x, y, k)}>
    <rect x="-4" y="-70" width="8" height="78" rx="4" fill="#fff4fb" />
    <circle cy="-92" r="32" fill={a} />
    <path d="M0 -92C-6 -102 8 -110 15 -99C22 -84 4 -72 -12 -79C-30 -90 -20 -116 2 -118" fill="none" stroke={b} strokeWidth="7" strokeLinecap="round" />
  </g>
);

const Fern = ({ x, y, k = 1, c, r = 0 }: { x: number; y: number; k?: number; c: string; r?: number }) => (
  <g transform={at(x, y, k, r)} fill={c}>
    {[-62, -34, -8, 18, 44, 68].map((d) => (
      <path key={d} transform={`rotate(${d})`} d="M0 6C-15 -20 -13 -66 0 -92C13 -66 15 -20 0 6Z" />
    ))}
  </g>
);

const Egg = ({ x, y, k = 1, a, b }: { x: number; y: number; k?: number; a: string; b: string }) => (
  <g transform={at(x, y, k)}>
    <path d="M0 -56C22 -56 34 -22 34 -4C34 16 19 26 0 26C-19 26 -34 16 -34 -4C-34 -22 -22 -56 0 -56Z" fill={a} />
    <g fill={b}>
      <circle cx="-12" cy="-22" r="8" />
      <circle cx="13" cy="-8" r="10" />
      <circle cx="-13" cy="8" r="6" />
      <circle cx="8" cy="-38" r="5" />
    </g>
  </g>
);

/** Jamur yang menyala di bukit Lila. */
const Glow = ({ x, y, k = 1, c, r = 0 }: { x: number; y: number; k?: number; c: string; r?: number }) => (
  <g transform={at(x, y, k, r)}>
    <ellipse cy="-46" rx="58" ry="46" fill={c} opacity="0.22" />
    <path d="M-10 6C-6 -10 -7 -26 -9 -42H9C7 -26 6 -10 10 6Z" fill="#fff6dc" />
    <path d="M-38 -38C-38 -66 -20 -80 0 -80C20 -80 38 -66 38 -38C26 -31 -26 -31 -38 -38Z" fill={c} />
    <g fill="#fff6dc">
      <circle cx="-15" cy="-54" r="6" />
      <circle cx="6" cy="-65" r="5" />
      <circle cx="19" cy="-48" r="6" />
    </g>
  </g>
);

/** Kue mangkuk untuk panggung gambar sendiri. */
const Cupcake = ({ x, y, k = 1, a, b }: { x: number; y: number; k?: number; a: string; b: string }) => (
  <g transform={at(x, y, k)}>
    <path d="M-40 -46H40L30 12C20 18 -20 18 -30 12Z" fill={b} />
    <path d="M-24 -46L-19 15M0 -46V17M24 -46L19 15" stroke="#fff" strokeWidth="7" opacity="0.55" />
    <path d="M-50 -44C-58 -66 -38 -76 -32 -74C-34 -94 -14 -102 -8 -98C-8 -112 4 -118 10 -122C10 -112 20 -108 18 -98C32 -100 38 -84 32 -74C48 -76 58 -60 50 -44C34 -34 -34 -34 -50 -44Z" fill={a} />
    <path d="M-34 -58C-12 -50 14 -50 36 -60M-18 -82C-4 -76 10 -76 22 -84" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
    <circle cx="8" cy="-124" r="11" fill="#ff5f9e" />
  </g>
);

const SABIT = "M30 -62A68 68 0 1 0 62 30A56 56 0 0 1 30 -62Z";

const cloud = "M-60 20C-86 20 -88 -12 -62 -14C-60 -40 -24 -48 -12 -28C2 -48 42 -40 40 -14C68 -16 74 20 46 20Z";

/** Tanah di bawah, lebar 1400 dan berpusat di tengah: HP hanya melihat bagian tengahnya. */
const GROUND: Record<Scene, ReactNode> = {
  kucing: (
    <>
      <path d="M0 130C150 90 300 150 480 118C620 93 790 93 930 118C1090 147 1250 90 1400 120V300H0Z" fill="#9068cf" />
      <Lolly x={560} y={136} k={0.86} a="#f77fb8" b="#ffd3e8" />
      <Lolly x={858} y={128} k={1.02} a="#ffd76f" b="#fff3cf" />
      <Lolly x={330} y={120} a="#8fdcd0" b="#e2fbf6" />
      <Lolly x={1100} y={126} a="#f77fb8" b="#ffd3e8" />
      <path d="M0 184C220 126 470 150 700 160C930 170 1200 126 1400 180V300H0Z" fill="#6f47b0" />
      <path d="M0 236C260 204 480 222 700 226C920 230 1170 204 1400 236V300H0Z" fill="#553391" />
      <g fill="#8a62cb">
        {[[520, 206, 1], [600, 250, 0.8], [840, 200, 0.9], [812, 258, 1], [380, 200, 1], [1010, 220, 1], [1180, 200, 1], [220, 220, 0.9]].map(([x, y, k]) => (
          <path key={x} d={HEART} transform={at(x, y, k)} />
        ))}
      </g>
    </>
  ),
  peri: (
    <>
      <path d="M0 150C150 104 300 160 480 132C620 110 790 110 930 132C1090 158 1250 104 1400 134V300H0Z" fill="#e3d2fc" />
      <g fill="#f6eeff">
        {[[60, 196, 2.2], [300, 190, 2.1], [530, 198, 1.7], [700, 214, 2.3], [872, 196, 1.8], [1100, 188, 2.2], [1330, 194, 2.2]].map(([x, y, k]) => (
          <path key={x} d={cloud} transform={at(x, y, k)} />
        ))}
        <rect y="222" width="1400" height="90" />
      </g>
      <g>
        {[[520, 236, 1.5, "#ff9ccb"], [604, 268, 1.1, "#a987e8"], [866, 232, 1.4, "#a987e8"], [806, 270, 1.1, "#ff9ccb"], [330, 240, 1.5, "#ff9ccb"], [1070, 240, 1.5, "#ff9ccb"]].map(([x, y, k, c]) => (
          <path key={x} d={HEART} transform={at(Number(x), Number(y), Number(k))} fill={String(c)} />
        ))}
      </g>
    </>
  ),
  dino: (
    <>
      <g>
        <path d={cloud} transform={at(866, 10, 0.62)} fill="#fff" />
        <path d="M780 150L838 44H892L960 150Z" fill="#c98a63" />
        <path d="M838 44H892L902 62C890 74 882 58 870 68C860 80 850 60 828 64Z" fill="#ff7b57" />
      </g>
      <path d="M0 130C150 90 300 150 480 118C620 93 790 93 930 118C1090 147 1250 90 1400 120V300H0Z" fill="#9bd48d" />
      <Fern x={548} y={170} k={1.05} c="#4fa35c" r={-8} />
      <Fern x={300} y={160} k={1.2} c="#4fa35c" />
      <Fern x={1080} y={164} k={1.2} c="#4fa35c" />
      <path d="M0 184C220 130 470 150 700 160C930 170 1200 130 1400 180V300H0Z" fill="#6fbd6b" />
      <Egg x={864} y={196} k={0.92} a="#fff3d0" b="#ff9d5c" />
      <Egg x={1010} y={196} k={0.8} a="#fff3d0" b="#7cc6e8" />
      <Fern x={526} y={238} k={0.7} c="#3f8f50" r={-14} />
      <Fern x={902} y={246} k={0.66} c="#3f8f50" r={16} />
      <path d="M0 236C260 208 480 222 700 226C920 230 1170 208 1400 236V300H0Z" fill="#4fa35c" />
    </>
  ),
  astronot: (
    <>
      <g transform={at(872, 126, 0.94, 12)}>
        <path d="M-15 32L0 62L15 32Z" fill="#ffd24f" />
        <path d="M-24 6L-44 36L-20 32ZM24 6L44 36L20 32Z" fill="#ff6f6f" />
        <path d="M0 -96C32 -62 32 -2 20 34H-20C-32 -2 -32 -62 0 -96Z" fill="#f5f8ff" />
        <path d="M0 -96C16 -80 24 -62 27 -44H-27C-24 -62 -16 -80 0 -96Z" fill="#ff6f6f" />
        <circle cy="-20" r="13" fill="#5fb7e8" stroke="#8fa6d6" strokeWidth="5" />
      </g>
      <path d="M0 170C220 114 470 146 700 156C930 166 1200 120 1400 168V300H0Z" fill="#8c9fd3" />
      <path d="M0 226C260 194 480 214 700 218C920 222 1170 194 1400 226V300H0Z" fill="#6c80bb" />
      <g fill="#7689c3">
        <ellipse cx="560" cy="168" rx="34" ry="10" />
        <ellipse cx="838" cy="184" rx="26" ry="8" />
        <ellipse cx="350" cy="160" rx="40" ry="11" />
        <ellipse cx="1090" cy="164" rx="42" ry="11" />
      </g>
      <g fill="#5a6da8">
        <ellipse cx="596" cy="246" rx="30" ry="9" />
        <ellipse cx="850" cy="240" rx="38" ry="10" />
      </g>
      <g>
        <rect x="536" y="78" width="6" height="88" rx="3" fill="#f5f8ff" />
        <path d="M542 82C560 74 576 92 598 82V120C576 130 560 112 542 120Z" fill="#ffd24f" />
      </g>
    </>
  ),
  unicorn: (
    <>
      <g fill="none" strokeWidth="24">
        <path d="M470 260A230 230 0 0 1 930 260" stroke="#ff9cc6" />
        <path d="M493 260A207 207 0 0 1 907 260" stroke="#ffd98a" />
        <path d="M516 260A184 184 0 0 1 884 260" stroke="#a5e3d6" />
        <path d="M539 260A161 161 0 0 1 861 260" stroke="#c5adf5" />
      </g>
      <g fill="#ffe3f0">
        {[[120, 190, 2.2], [360, 186, 2.1], [520, 196, 1.7], [880, 192, 1.8], [1060, 186, 2.2], [1300, 190, 2.2]].map(([x, y, k]) => (
          <path key={x} d={cloud} transform={at(x, y, k)} />
        ))}
        <rect y="222" width="1400" height="90" />
      </g>
      <g fill="#fffafd">
        {[[40, 246, 2], [250, 250, 2.1], [450, 244, 1.9], [610, 262, 1.8], [790, 262, 1.8], [950, 246, 1.9], [1150, 250, 2.1], [1360, 246, 2]].map(([x, y, k]) => (
          <path key={x} d={cloud} transform={at(x, y, k)} />
        ))}
        <rect y="272" width="1400" height="40" />
      </g>
    </>
  ),
  lila: (
    <>
      <path d="M0 130C150 84 300 150 480 116C620 90 790 90 930 116C1090 146 1250 84 1400 120V300H0Z" fill="#6a4bb0" />
      <Glow x={546} y={150} k={0.95} c="#7fd9c0" r={-5} />
      <Glow x={866} y={142} k={1.12} c="#ffb98f" r={4} />
      <Glow x={330} y={140} k={1.1} c="#ffb98f" />
      <Glow x={1090} y={146} k={1.1} c="#7fd9c0" />
      <path d="M0 184C220 128 470 152 700 162C930 172 1200 128 1400 180V300H0Z" fill="#513690" />
      <Glow x={898} y={222} k={0.62} c="#7fd9c0" r={8} />
      <Glow x={512} y={226} k={0.66} c="#ffd76a" r={-8} />
      <path d="M0 236C260 206 480 222 700 226C920 230 1170 206 1400 236V300H0Z" fill="#3b2570" />
      <g fill="#ffe9a8">
        {[[586, 204, 0.5], [640, 246, 0.42], [812, 196, 0.5], [770, 250, 0.42], [420, 214, 0.5], [1000, 214, 0.5], [200, 220, 0.5], [1220, 216, 0.5]].map(([x, y, k]) => (
          <path key={x} d={STAR} transform={at(x, y, k)} />
        ))}
      </g>
    </>
  ),
  stiker: (
    <>
      <path d="M0 126C150 84 300 142 480 112C620 90 790 90 930 112C1090 140 1250 84 1400 116V300H0Z" fill="#b48fe6" />
      <Cupcake x={544} y={168} k={0.92} a="#ffb3d3" b="#8a5fd0" />
      <Cupcake x={866} y={164} k={1.02} a="#f6edff" b="#ff86b9" />
      <Cupcake x={320} y={158} k={1.1} a="#f6edff" b="#ff86b9" />
      <Cupcake x={1096} y={160} k={1.1} a="#ffb3d3" b="#8a5fd0" />
      <path d="M0 184C220 134 470 152 700 162C930 172 1200 134 1400 182V300H0Z" fill="#8a5fd0" />
      <g fill="#fff" opacity="0.9">
        {Array.from({ length: 48 }, (_, i) => (
          <circle key={i} cx={i * 30} cy={(228 - 12 * Math.sin((i / 47) * Math.PI)).toFixed(1)} r="15" />
        ))}
      </g>
      <path d="M0 232C260 212 480 218 700 220C920 222 1170 212 1400 232V300H0Z" fill="#4b2f78" />
      <g fill="#ff9cc8">
        {[[520, 268, 0.9], [598, 250, 0.7], [700, 272, 0.8], [806, 252, 0.7], [884, 268, 0.9], [360, 262, 0.9], [1040, 262, 0.9], [200, 262, 0.8], [1200, 262, 0.8]].map(([x, y, k]) => (
          <path key={x} d={HEART} transform={at(x, y, k)} />
        ))}
      </g>
    </>
  ),
};

const Star = ({ className, c, i = 0 }: { className: string; c: string; i?: number }) => (
  <svg viewBox="-12 -12 24 24" className={`${s.sky} ${s.twinkle} ${className}`} style={{ "--i": i } as CSSProperties}>
    <path d={STAR} fill={c} stroke={c} strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const Cloud = ({ className, c = "#fff", i = 0 }: { className: string; c?: string; i?: number }) => (
  <svg viewBox="-92 -52 170 78" className={`${s.sky} ${s.drift} ${className}`} style={{ "--i": i } as CSSProperties}>
    <path d={cloud} fill={c} />
  </svg>
);

/** Pelangi kecil yang ujungnya bertumpu di awan. */
const Rainbow = ({ className }: { className: string }) => (
  <svg viewBox="-150 -130 300 190" className={`${s.sky} ${className}`}>
    <g fill="none" strokeWidth="17">
      <path d="M-104 20A104 104 0 0 1 104 20" stroke="#ff9ccb" />
      <path d="M-88 20A88 88 0 0 1 88 20" stroke="#ffe08a" />
      <path d="M-72 20A72 72 0 0 1 72 20" stroke="#a5e3d6" />
      <path d="M-56 20A56 56 0 0 1 56 20" stroke="#9fcdf7" />
    </g>
    <path d={cloud} transform={at(-80, 30, 0.8)} fill="#fff" />
    <path d={cloud} transform={at(86, 30, 0.8)} fill="#fff" />
  </svg>
);

const SKY: Record<Scene, ReactNode> = {
  kucing: (
    <>
      <svg viewBox="0 0 200 200" className={`${s.sky} ${s.moon}`}>
        <circle cx="100" cy="100" r="96" fill="#fff3c4" />
        <g fill="#f8e3a0">
          <circle cx="64" cy="70" r="15" />
          <circle cx="136" cy="58" r="9" />
          <circle cx="146" cy="126" r="19" />
          <circle cx="78" cy="138" r="10" />
        </g>
      </svg>
      <Cloud className={s.sky1} c="#d9c2fa" />
      <Cloud className={s.sky2} c="#d9c2fa" i={1} />
      <Star className={s.star1} c="#fff3c4" />
      <Star className={s.star2} c="#fff3c4" i={1} />
      <Star className={s.star3} c="#ffc4e1" i={2} />
      <Star className={s.star4} c="#fff3c4" i={3} />
    </>
  ),
  peri: (
    <>
      <Rainbow className={s.bowRight} />
      <Rainbow className={s.bowLeft} />
      <Cloud className={s.sky3} i={2} />
      <Star className={s.star1} c="#ffdf7e" />
      <Star className={s.star2} c="#ff9ccb" i={1} />
      <Star className={s.star3} c="#ffdf7e" i={2} />
      <Star className={s.star4} c="#ff9ccb" i={3} />
      <Star className={s.star5} c="#fff" i={4} />
      <Star className={s.star6} c="#ffdf7e" i={5} />
    </>
  ),
  dino: (
    <>
      <svg viewBox="0 0 200 200" className={`${s.sky} ${s.moon}`}>
        <circle cx="100" cy="100" r="96" fill="#ffe9a6" />
        <circle cx="100" cy="100" r="74" fill="#ffd866" />
      </svg>
      <Cloud className={s.sky1} />
      <Cloud className={s.sky2} i={1} />
      <Cloud className={s.sky3} i={2} />
    </>
  ),
  astronot: (
    <>
      <svg viewBox="0 0 260 200" className={`${s.sky} ${s.moon} ${s.planet}`}>
        <g transform="rotate(-22 128 98)" fill="none" strokeWidth="13" strokeLinecap="round">
          <path d="M12 98A116 27 0 0 1 244 98" stroke="#f2b765" />
          <circle cx="128" cy="98" r="70" fill="#ff9d6b" />
          <path d="M66 74C96 84 160 84 190 74M60 116C92 128 164 128 196 116" stroke="#ffb98f" strokeWidth="15" strokeLinecap="butt" />
          <path d="M12 98A116 27 0 0 0 244 98" stroke="#ffe3ae" />
        </g>
      </svg>
      <Star className={s.star1} c="#ffe08a" />
      <Star className={s.star2} c="#fff" i={1} />
      <Star className={s.star3} c="#ffe08a" i={2} />
      <Star className={s.star4} c="#fff" i={3} />
      <Star className={s.star5} c="#fff" i={4} />
      <Star className={s.star6} c="#ffe08a" i={5} />
    </>
  ),
  unicorn: (
    <>
      <Cloud className={s.sky1} />
      <Cloud className={s.sky2} i={1} />
      <Star className={s.star1} c="#ffcf5c" />
      <Star className={s.star2} c="#fff" i={1} />
      <Star className={s.star3} c="#c5adf5" i={2} />
      <Star className={s.star4} c="#ffcf5c" i={3} />
      <Star className={s.star5} c="#fff" i={4} />
    </>
  ),
  lila: (
    <>
      {/* Di sampul bulannya sudah dipakai Lila bergelantungan, jadi yang ini hanya tampil di halaman isi. */}
      <svg viewBox="-80 -80 160 160" className={`${s.sky} ${s.moon} ${s.skyMoon}`}>
        <path d={SABIT} fill="#ffe08a" />
      </svg>
      <Cloud className={s.sky1} c="#7d5fc0" />
      <Cloud className={s.sky2} c="#7d5fc0" i={1} />
      <Star className={s.star1} c="#ffe08a" />
      <Star className={s.star2} c="#fff" i={1} />
      <Star className={s.star3} c="#8fe3cb" i={2} />
      <Star className={s.star4} c="#ffe08a" i={3} />
      <Star className={s.star5} c="#fff" i={4} />
      <Star className={s.star6} c="#ffe08a" i={5} />
    </>
  ),
  stiker: (
    <>
      <Cloud className={s.sky1} c="#f3e6ff" />
      <Cloud className={s.sky2} c="#f3e6ff" i={1} />
      <Star className={s.star3} c="#fff" i={2} />
      <Star className={s.star4} c="#ffe08a" i={3} />
      <Star className={s.star5} c="#ffe08a" i={4} />
      <Star className={s.star6} c="#fff" i={5} />
    </>
  ),
};

export function World({ k }: { k: Scene }) {
  return (
    <div className={s.world} aria-hidden="true">
      {SKY[k]}
      <svg className={s.ground} viewBox="0 0 1400 300" preserveAspectRatio="xMidYMax slice">
        {GROUND[k]}
      </svg>
    </div>
  );
}

/** Api lilin dengan asap yang baru muncul setelah ditiup. Titik (x, y) = ujung bawah sumbu. */
const Flame = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <g transform={at(x, y)} style={{ "--i": i } as CSSProperties}>
    <path className={s.wick} d="M0 2V-9" />
    <path className={s.smoke} d="M0 -12C-8 -24 8 -32 0 -46C-7 -58 7 -66 1 -80" />
    <g className={s.flame}>
      <circle className={s.halo} cy="-24" r="36" />
      <path className={s.flameOut} d="M0 -50C10 -36 15 -29 13 -19C10 -8 -10 -8 -13 -19C-15 -29 -6 -34 0 -50Z" />
      <path className={s.flameIn} d="M0 -32C5 -25 7 -21 5 -16C4 -12 -4 -12 -5 -16C-7 -21 -4 -26 0 -32Z" />
    </g>
  </g>
);

/** Lilin angka umur di sisi kanan kue, atau tiga lilin batang kalau umurnya kosong. */
function Candles({ age }: { age: string }) {
  if (!age) {
    return [272, 302, 332].map((x, i) => (
      <g key={x}>
        <rect className={`${s.stick} ${s[`tone${i}`]}`} x={x - 8} y={i === 1 ? 214 : 226} width="16" height={i === 1 ? 78 : 66} rx="5" />
        <Flame x={x} y={i === 1 ? 212 : 224} i={i} />
      </g>
    ));
  }
  const size = [104, 88, 64][age.length - 1];
  const step = size * 0.6;
  return [...age].map((d, i) => {
    const x = 304 + (i - (age.length - 1) / 2) * step;
    return (
      <g key={i}>
        <path className={s.pick} d={`M${x} 272V294`} />
        <text className={s.digit} x={x} y="282" style={{ fontSize: size }}>
          {d}
        </text>
        <Flame x={x} y={280 - size * 0.76} i={i} />
      </g>
    );
  });
}

/** Lila bergelantungan terbalik di bulan sabit. Saat lilin ditiup dia berputar dan terbang ke atas kue. */
const Hanging = () => (
  <>
    <g className={s.perch}>
      <path d={SABIT} transform="translate(136 42) rotate(62) scale(0.5)" />
    </g>
    <g className={s.bat}>
      <g className={s.sway}>
        <FriendBody k="lila" />
      </g>
    </g>
  </>
);

const SPRINKLES = [
  [66, 356, 30], [88, 388, 100], [60, 414, 150], [104, 420, 20], [330, 354, 70], [312, 390, 10], [342, 412, 120], [298, 424, 50],
  [150, 432, 80], [204, 436, 20], [250, 430, 130],
];

/**
 * Kue ulang tahun dengan karakter di belakangnya. Permukaan kue ada di y 292. Sebelum dibuka,
 * karakternya bertumpu di tepi kue; setelah lilinnya padam, dia melompat ke atas kue.
 */
export function PartyCake({ k, age, stickers }: { k: Scene; age: string; stickers?: Stickers }) {
  return (
    <svg viewBox="0 0 400 470" className={s.box} aria-hidden="true">
      <defs>
        <clipPath id="kk-belakang">
          <path d="M-200 -600H600V300H-200Z" />
        </clipPath>
        <clipPath id="kk-kue">
          <path d="M34 292V424C34 452 366 452 366 424V292Z" />
        </clipPath>
      </defs>
      <ellipse className={s.boxShadow} cx="200" cy="462" rx="150" ry="9" />
      <path className={s.plate} d="M4 430C4 420 396 420 396 430C396 446 330 462 200 462C70 462 4 446 4 430Z" />
      <g clipPath="url(#kk-belakang)">
        {k === "stiker" ? (
          // Gambar klien berdiri diam di atas kue; yang bergerak cukup pestanya.
          <>
            {stickers?.cover ? <image className={stickers.party ? s.before : undefined} href={stickers.cover} x="10" y="6" width="256" height="284" preserveAspectRatio="xMidYMax meet" /> : null}
            {stickers?.party ? <image className={stickers.cover ? s.after : undefined} href={stickers.party} x="10" y="6" width="256" height="284" preserveAspectRatio="xMidYMax meet" /> : null}
          </>
        ) : k === "lila" ? (
          <Hanging />
        ) : (
          <g className={s.friend}>
            <g transform="translate(-6 67) scale(0.96)">
              <FriendBody k={k} />
            </g>
          </g>
        )}
      </g>
      <g clipPath="url(#kk-kue)">
        <rect className={s.cakeBody} x="30" y="286" width="340" height="170" />
        <path className={s.cakeLayer} d="M30 384C90 402 310 402 370 384V400C310 418 90 418 30 400Z" />
        {SPRINKLES.map(([x, y, r], i) => (
          <rect key={i} className={s[`tone${i % 3}`]} x={x - 8} y={y - 3} width="16" height="6" rx="3" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
      <path className={s.boxLine} d="M34 292V424C34 452 366 452 366 424V292" />
      <path
        className={s.icing}
        d="M34 292C34 268 366 268 366 292V326C366 344 340 344 340 326C340 314 320 316 320 330V350C320 370 292 370 292 350V336C292 322 270 324 270 338V342C270 360 242 360 242 342C242 328 220 328 220 342V356C220 376 192 376 192 356V340C192 326 170 326 170 340C170 358 142 358 142 340V336C142 322 120 322 120 336V352C120 372 92 372 92 352V332C92 318 72 318 72 330C72 346 34 346 34 326Z"
      />
      <g className={s.dollops}>
        {[56, 98, 140, 182, 224, 266, 308, 346].map((x, i) => (
          <path key={x} d={`M${x - 21} ${[298, 303, 306, 307, 307, 306, 303, 298][i]}c-2 -15 9 -17 13 -20c3 -3 4 -8 9 -8c5 0 5 6 9 9c5 4 13 6 11 19c-9 7 -33 7 -42 0Z`} />
        ))}
      </g>
      <Candles age={age} />
      {k === "lila" || k === "stiker" ? null : <Paw k={k} className={s.grip} x={62} y={286} />}
    </svg>
  );
}

/** Tirai pendek berenda dengan pita, pengganti umbul-umbul di panggung gambar sendiri. */
export function Drape() {
  const W = 412 / 4;
  return (
    <svg className={s.bunting} viewBox="0 0 412 84" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * W} 0)`}>
          <g className={s.tone3}>
            {Array.from({ length: 11 }, (_, j) => {
              const u = (j + 0.5) / 11;
              return <circle key={j} cx={u * W} cy={(12 + 42 * Math.sin(u * Math.PI)).toFixed(1)} r="6.6" />;
            })}
          </g>
          <path d={`M0 -6H${W}V12C${W - 14} 68 14 68 0 12Z`} fill="#5b3a94" />
          <path d={`M12 0C22 34 40 44 ${W / 2} 46M${W - 12} 0C${W - 22} 34 ${W - 40} 44 ${W / 2} 46M30 0C36 18 44 26 ${W / 2} 28M${W - 30} 0C${W - 36} 18 ${W - 44} 26 ${W / 2} 28`} fill="none" stroke="#7d58bd" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <DotBow key={i} x={i * W} y={15} r={0} k={0.44} a="#ff86b9" b="#ffe3f0" line="#2e1f45" />
      ))}
    </svg>
  );
}

/** Pita untuk judul bagian dan bingkai foto. */
export function Bow({ className }: { className?: string }) {
  return (
    <svg viewBox="-56 -44 112 88" className={className} aria-hidden="true">
      <path d="M-6 8L-26 40L-12 36L-4 42L4 12ZM6 8L26 40L12 36L4 42L-4 12Z" fill="#ff86b9" stroke="#2e1f45" strokeWidth="5" strokeLinejoin="round" />
      <DotBow x={0} y={-4} r={0} a="#ff86b9" b="#ffe3f0" line="#2e1f45" />
    </svg>
  );
}

/** Umbul-umbul di atas sampul. */
export function Bunting() {
  const y = (x: number) => 6 + 36 * (1 - ((x - 206) / 212) ** 2);
  return (
    <svg className={s.bunting} viewBox="0 0 412 92" aria-hidden="true">
      <path className={s.rope} d="M-6 6Q206 78 418 6" />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 8 + i * 51;
        return <path key={i} className={s[`tone${i % 4}`]} d={`M${x} ${y(x)}L${x + 40} ${y(x + 40)}L${x + 21} ${y(x + 20) + 42}Z`} />;
      })}
    </svg>
  );
}

export function Balloon({ className, tone, i }: { className: string; tone: 0 | 1 | 2 | 3; i: number }) {
  return (
    <svg viewBox="-4 -4 88 214" className={`${s.balloon} ${s[`tone${tone}`]} ${className}`} style={{ "--i": i } as CSSProperties} aria-hidden="true">
      <path className={s.string} d="M40 104C52 128 30 146 41 170C46 182 40 192 42 204" />
      <path className={s.rubber} d="M40 98L31 110H49Z" />
      <path className={s.rubber} d="M40 2C64 2 78 22 76 46C74 72 54 98 40 98C26 98 6 72 4 46C2 22 16 2 40 2Z" />
      <path className={s.shine} d="M17 42C16 28 22 19 31 15" />
    </svg>
  );
}

const SHAPES = [STAR, HEART, "M-6 -6H6V6H-6Z", "M0 -7A7 7 0 1 1 0 7A7 7 0 1 1 0 -7Z"];

/** Serpihan yang menyembur dari kue. Arah dan jarak dihitung dari nomor urut supaya tetap sama di server dan browser. */
export function Burst({ count = 46 }: { count?: number }) {
  return (
    <div className={s.burst} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = -90 + ((i * 47) % 150) - 75;
        const far = 34 + ((i * 29) % 40);
        const style = {
          "--dx": `${(Math.cos((angle * Math.PI) / 180) * far).toFixed(1)}svh`,
          "--dy": `${(Math.sin((angle * Math.PI) / 180) * far).toFixed(1)}svh`,
          "--spin": `${((i * 73) % 720) - 360}deg`,
          "--wait": `${((i * 13) % 26) / 100}s`,
          width: 18 + ((i * 7) % 17),
        } as CSSProperties;
        return (
          <svg key={i} viewBox="-12 -12 24 24" className={s[`tone${i % 4}`]} style={style}>
            <path d={SHAPES[i % 4]} />
          </svg>
        );
      })}
    </div>
  );
}

/** Lencana umur berbentuk bintang tumpul. */
export function AgeBadge({ age, className }: { age: string; className: string }) {
  const n = 12;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? 49 : 60;
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join("L");
  return (
    <svg viewBox="-70 -70 140 140" className={className} aria-hidden="true">
      <path className={s.badge} d={`M${pts}Z`} />
      <text className={s.badgeText} y={age.length > 2 ? 14 : 20} style={{ fontSize: age.length > 2 ? 42 : age.length > 1 ? 56 : 66 }}>
        {age}
      </text>
    </svg>
  );
}
