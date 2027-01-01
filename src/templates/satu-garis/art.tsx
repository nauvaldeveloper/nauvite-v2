import type { CSSProperties, ReactNode } from "react";
import { LINES } from "./lines";
import s from "./template.module.css";

/**
 * Gambar garis (dibuat dengan Figma AI lalu dijadikan jalur vektor, lihat docs/ASET.md). Setiap ruas punya waktu
 * mulai dan lama sendiri, jadi garisnya tumbuh dari tepi kiri, membentuk gambar, lalu keluar di tepi kanan.
 */
export type LineName = keyof typeof LINES;
type Drawing = { w: number; h: number; enter: number; leave: number; exit?: number; strokes: (string | number)[][] };

const FAR = 1600;

const Stroke = ({ d, at, span }: { d: string; at: number; span: number }) => (
  <path className={s.stroke} pathLength="1" d={d} style={{ "--at": at, "--span": span } as CSSProperties} />
);

export function LineArt({ name, className = "" }: { name: LineName; className?: string }) {
  const { w, h, enter, leave, exit = w - 2, strokes }: Drawing = LINES[name];
  return (
    <svg className={`${s.line} ${className}`} viewBox={`0 0 ${w} ${h}`} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden="true">
      <Stroke d={`M${-FAR} ${enter}H2`} at={0} span={0.1} />
      {strokes.map(([d, at, span], i) => (
        <Stroke key={i} d={String(d)} at={0.06 + Number(at) * 0.86} span={Number(span) * 0.86} />
      ))}
      <Stroke d={`M${exit} ${leave}H${w + FAR}`} at={0.9} span={0.1} />
    </svg>
  );
}

/** Foto di dalam lengkungan yang digambar garis yang sama. Tanpa foto, isinya `children`. */
export function Arch({ src, alt = "", lazy, className = "", children }: { src?: string; alt?: string; lazy?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={`${s.arch} ${className}`}>
      <svg className={s.line} viewBox="0 0 240 400" aria-hidden="true">
        <Stroke d={`M${-FAR} 420H-100`} at={0} span={0.14} />
        <Stroke
          d="M-100 420C-56 420-13 434-13 396V120A133 133 0 0 1 253 120V392C253 438 212 438 218 418C224 401 262 420 310 417"
          at={0.1}
          span={0.78}
        />
        <Stroke d={`M310 417H${FAR}`} at={0.86} span={0.14} />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src ? <img className={s.photo} src={src} alt={alt} loading={lazy ? "lazy" : undefined} /> : <div className={`${s.photo} ${s.empty}`}>{children}</div>}
    </div>
  );
}
