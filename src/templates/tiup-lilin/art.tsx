import type { CSSProperties } from "react";
import s from "./template.module.css";

/** Semua gambar tema Tiup Lilin: kue bertingkat, lilin angka, balon, umbul-umbul, dan konfeti. SVG buatan sendiri. */

/** Api lilin beserta sumbu dan asapnya. Titik (x, y) = ujung bawah sumbu. */
function Flame({ x, y, i }: { x: number; y: number; i: number }) {
  return (
    <g transform={`translate(${x} ${y})`} style={{ "--i": i } as CSSProperties}>
      <path className={s.wick} d="M0 0C1 -4 0 -6 0 -9" />
      <path className={s.smoke} d="M0 -12C-7 -22 7 -30 0 -42C-6 -52 6 -60 1 -72" />
      <g className={s.flame}>
        <circle className={s.halo} cy="-22" r="34" />
        <path className={s.flameOut} d="M0 -46C9 -33 13 -26 11 -17C9 -9 -9 -9 -11 -17C-13 -26 -5 -32 0 -46Z" />
        <path className={s.flameIn} d="M0 -32C5 -25 6 -21 5 -16C4 -11 -4 -11 -5 -16C-6 -21 -3 -25 0 -32Z" />
      </g>
    </g>
  );
}

/** Lilin angka sesuai umur, atau tiga lilin batang kalau umurnya kosong. */
function Candles({ age }: { age: string }) {
  if (!age) {
    return (
      <g>
        {[126, 160, 194].map((x, i) => (
          <g key={x}>
            <rect className={s.stick} x={x - 6} y={i === 1 ? 62 : 70} width="12" height={i === 1 ? 58 : 50} rx="3" />
            <path className={s.stickStripe} d={`M${x - 6} ${84 + (i % 2) * 4}l12 -8M${x - 6} ${98 + (i % 2) * 4}l12 -8M${x - 6} ${112 + (i % 2) * 4}l12 -8`} />
            <Flame x={x} y={i === 1 ? 63 : 71} i={i} />
          </g>
        ))}
      </g>
    );
  }
  const step = age.length > 2 ? 48 : 58;
  return (
    <g>
      {[...age].map((d, i) => {
        const x = 160 + (i - (age.length - 1) / 2) * step;
        return (
          <g key={i}>
            <path className={s.pick} d={`M${x} 104V126`} />
            <text className={s.digitBack} x={x} y="116">
              {d}
            </text>
            <text className={s.digit} x={x} y="116">
              {d}
            </text>
            <Flame x={x} y={49} i={i} />
          </g>
        );
      })}
    </g>
  );
}

const pearls = (x1: number, x2: number, y: number, r: number) => {
  const n = Math.round((x2 - x1) / (r * 1.75));
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = x1 + ((x2 - x1) * i) / n;
    return <path key={i} className={s.shell} d={`M${x - r} ${y + r * 0.5}C${x - r} ${y - r} ${x + r} ${y - r} ${x + r} ${y + r * 0.5}C${x + r * 0.6} ${y + r} ${x - r * 0.6} ${y + r} ${x - r} ${y + r * 0.5}Z`} />;
  });
};

/** Taburan warna-warni di badan kue. Letaknya tetap supaya server dan browser sama. */
const SPRINKLES = [
  [92, 176, 20], [112, 186, 70], [134, 174, 120], [160, 188, 40], [184, 176, 100], [207, 187, 10], [228, 176, 60],
  [60, 250, 80], [80, 266, 20], [104, 252, 130], [128, 268, 50], [152, 254, 100], [176, 268, 15], [200, 252, 70],
  [224, 267, 120], [246, 252, 35], [264, 264, 90],
];

export function Cake({ age, className }: { age: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 -14 320 336" role="img" aria-label={age ? `Kue ulang tahun dengan lilin angka ${age}` : "Kue ulang tahun dengan tiga lilin"}>
      <defs>
        <linearGradient id="tl-badan" x1="0" x2="1">
          <stop offset="0" className={s.cakeShade} />
          <stop offset="0.22" className={s.cakeLight} />
          <stop offset="0.7" className={s.cakeBase} />
          <stop offset="1" className={s.cakeShade} />
        </linearGradient>
        <linearGradient id="tl-krim" x1="0" x2="1">
          <stop offset="0" className={s.icingShade} />
          <stop offset="0.25" className={s.icingLight} />
          <stop offset="0.65" className={s.icingBase} />
          <stop offset="1" className={s.icingShade} />
        </linearGradient>
      </defs>
      {/* Piring kaki */}
      <ellipse className={s.shadow} cx="160" cy="316" rx="92" ry="6" />
      <path className={s.standDark} d="M138 292H182L190 310Q160 318 130 310Z" />
      <ellipse className={s.standDark} cx="160" cy="292" rx="150" ry="13" />
      <ellipse className={s.stand} cx="160" cy="287" rx="150" ry="13" />
      {/* Tingkat bawah */}
      <path fill="url(#tl-badan)" d="M40 210V276C40 290 280 290 280 276V210Z" />
      {SPRINKLES.map(([x, y, r], i) => (
        <rect key={i} className={s[`sprinkle${i % 4}`]} x={x - 5} y={y - 1.7} width="10" height="3.4" rx="1.7" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <ellipse className={s.icingTop} cx="160" cy="207" rx="120" ry="15" />
      <path
        fill="url(#tl-krim)"
        d="M40 207C40 190 280 190 280 207V226C280 238 264 238 264 226C264 216 250 218 250 228V244C250 256 232 256 232 244V232C232 222 218 222 218 232V238C218 248 202 248 202 238V234C202 224 186 224 186 236V252C186 264 168 264 168 252V236C168 226 152 226 152 236V240C152 250 136 250 136 240V234C136 224 120 224 120 234V250C120 262 102 262 102 250V232C102 222 88 222 88 232V236C88 246 72 246 72 236V226C72 216 58 218 58 228C58 238 40 238 40 226Z"
      />
      {/* Tingkat atas */}
      <path fill="url(#tl-badan)" d="M76 134V200C76 212 244 212 244 200V134Z" />
      {SPRINKLES.slice(0, 7).map(([x, y, r], i) => (
        <rect key={i} className={s[`sprinkle${(i + 2) % 4}`]} x={x - 5} y={y - 1.7} width="10" height="3.4" rx="1.7" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {pearls(82, 238, 204, 9)}
      <ellipse className={s.icingTop} cx="160" cy="131" rx="84" ry="12" />
      <Candles age={age} />
      <path
        fill="url(#tl-krim)"
        d="M76 131C76 145 244 145 244 131V150C244 161 229 161 229 150C229 141 216 142 216 151V166C216 177 200 177 200 166V154C200 145 187 145 187 154V159C187 169 172 169 172 159V156C172 147 158 147 158 156V171C158 182 142 182 142 171V155C142 146 129 146 129 155V160C129 170 114 170 114 160V153C114 144 102 143 102 152V157C102 167 88 167 88 157V150C88 143 76 146 76 146Z"
      />
      {[88, 232].map((x) => (
        <g key={x} transform={`translate(${x} 122)`}>
          <circle className={s.cherry} r="11" />
          <circle className={s.cherryShine} cx="-4" cy="-4" r="3" />
          <path className={s.stem} d="M1 -10C3 -20 8 -25 14 -27" />
        </g>
      ))}
      {pearls(48, 272, 281, 10)}
      {/* Pita dan hati, hanya tampil di warna Anggur */}
      <g className={s.sweet}>
        {[88, 232].map((x) => (
          <path key={x} className={s.heart} transform={`translate(${x} 116) rotate(${x < 160 ? -12 : 12})`} d="M0 15C-22 0 -18 -17 -8 -17C-3 -17 0 -13 0 -9C0 -13 3 -17 8 -17C18 -17 22 0 0 15Z" />
        ))}
        <g transform="translate(160 206)">
          <path className={s.bowTail} d="M-6 6L-30 46L-17 43L-10 54L4 10ZM6 6L30 46L17 43L10 54L-4 10Z" />
          <path className={s.bow} d="M0 0C-14 -26 -50 -30 -54 -14C-58 4 -56 22 -46 24C-32 26 -12 14 0 4C12 14 32 26 46 24C56 22 58 4 54 -14C50 -30 14 -26 0 0Z" />
          <path className={s.bowFold} d="M-12 -2C-24 -8 -34 -10 -42 -8M-12 6C-24 10 -32 13 -40 13M12 -2C24 -8 34 -10 42 -8M12 6C24 10 32 13 40 13" />
          <rect className={s.bowTail} x="-11" y="-12" width="22" height="26" rx="9" />
        </g>
      </g>
    </svg>
  );
}

/** Balon dengan tali. `label` untuk balon angka umur. */
export function Balloon({ className, tone, i = 0 }: { className?: string; tone: 0 | 1 | 2 | 3; i?: number }) {
  return (
    <svg className={`${s.balloon} ${s[`tone${tone}`]} ${className ?? ""}`} viewBox="0 0 80 200" style={{ "--i": i } as CSSProperties} aria-hidden="true">
      <path className={s.string} d="M40 102C52 126 30 144 41 168C46 180 40 190 42 200" />
      <path className={s.rubber} d="M40 2C64 2 78 22 76 46C74 72 54 96 40 98C26 96 6 72 4 46C2 22 16 2 40 2Z" />
      <path className={s.rubberShade} d="M76 46C74 72 54 96 40 98C60 82 68 54 58 10C71 18 78 32 76 46Z" />
      <path className={s.rubber} d="M40 96L33 106H47Z" />
      <path className={s.shine} d="M16 40C15 26 22 16 31 13" />
    </svg>
  );
}

/** Umbul-umbul segitiga di atas layar. */
export function Bunting({ className }: { className?: string }) {
  const flags = Array.from({ length: 9 }, (_, i) => {
    const x = 4 + i * 45;
    const y = (t: number) => 8 + 34 * (1 - ((t - 206) / 206) ** 2);
    return (
      <path
        key={i}
        className={s[`flag${i % 4}`]}
        style={{ "--i": i } as CSSProperties}
        d={`M${x} ${y(x)}L${x + 38} ${y(x + 38)}L${x + 20} ${y(x + 20) + 44}Z`}
      />
    );
  });
  return (
    <svg className={`${s.bunting} ${className ?? ""}`} viewBox="0 0 412 96" aria-hidden="true">
      <path className={s.rope} d="M-6 7Q206 78 418 7" />
      {flags}
    </svg>
  );
}

/** Potongan konfeti. Letak dan warnanya dihitung dari nomor urut, jadi selalu sama. */
export function Confetti({ className, count = 34 }: { className?: string; count?: number }) {
  return (
    <div className={`${s.confetti} ${className ?? ""}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={s[`paper${i % 4}`]}
          data-shape={i % 3}
          style={
            {
              "--x": `${(i * 61.8) % 100}%`,
              "--dx": `${((i * 37) % 120) - 60}px`,
              "--spin": `${((i * 83) % 540) + 180}deg`,
              "--delay": `${((i * 29) % 60) / 100}s`,
              "--long": `${2.2 + ((i * 17) % 14) / 10}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Tiga lilin kecil, hiasan judul bagian. */
export function CandleMark() {
  return (
    <svg className={s.mark} viewBox="0 0 74 44" aria-hidden="true">
      {[16, 37, 58].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 0 : 6})`}>
          <rect className={s[`flag${i}`]} x="-4" y="18" width="8" height={i === 1 ? 26 : 20} rx="2" />
          <path className={s.markFlame} d="M0 2C4 8 5 11 4 14C3 17 -3 17 -4 14C-5 11 -3 7 0 2Z" />
        </g>
      ))}
    </svg>
  );
}

/** Potongan kue untuk penutup. */
export function Slice({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 150" aria-hidden="true">
      <ellipse className={s.stand} cx="100" cy="134" rx="94" ry="14" />
      <path className={s.sliceSide} d="M24 70L176 52V112L24 128Z" />
      <path className={s.sliceCream} d="M24 92L176 76V86L24 104Z" />
      <path className={s.icingTop} d="M24 70C60 36 120 26 176 52L24 70Z" />
      <path className={s.sliceDrip} d="M24 70L176 52V62C170 72 160 72 158 62C154 58 146 60 146 68C146 80 132 80 132 70C130 62 120 64 120 72C120 82 106 82 106 74C104 66 94 68 94 78C94 90 80 90 80 78C78 70 68 72 68 80C68 88 56 88 56 80C54 74 44 74 44 82C44 90 24 90 24 82Z" />
      <circle className={s.cherry} cx="118" cy="36" r="12" />
      <circle className={s.cherryShine} cx="114" cy="32" r="3.2" />
      <path className={s.stem} d="M119 25C121 14 128 9 136 8" />
    </svg>
  );
}
