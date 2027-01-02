import type { CSSProperties, ReactNode } from "react";
import b from "./base.module.css";
import f from "./framed.module.css";

/**
 * Bagian yang dipakai bersama oleh tema panggung berbingkai: Tirai Beludru, Jendela Toskana, Seribu Lentera,
 * Kupu Biru, Beranda Sakura, dan Kabut Pinus. Ukuran bingkai dan letak fotonya diatur lewat variabel di CSS tema.
 */

/* eslint-disable @next/next/no-img-element */
export const Scenery = ({ src, className, mirror = true }: { src: string; className?: string; mirror?: boolean }) => (
  <div className={`${f.scenery} ${className ?? ""}`} data-el="scenery" aria-hidden="true">
    <div className={b.plate}>
      <img src={src} alt="" />
    </div>
    {mirror ? (
      <div className={`${b.plate} ${b.mirror}`}>
        <img src={src} alt="" />
      </div>
    ) : null}
  </div>
);

export const Framed = ({ photo, src, children }: { photo: ReactNode; src: string; children?: ReactNode }) => (
  <div className={f.framed} data-el="framed">
    <div className={f.photo} data-el="framed-photo">
      {photo}
    </div>
    <img className={f.frame} src={src} alt="" />
    {children}
  </div>
);

export const Frame = ({ src }: { src: string }) => <img className={f.frame} src={src} alt="" loading="lazy" />;

/** Gambar adegan sebagai latar hitung mundur dan penutup. */
export const Backdrop = ({ src, kind, children }: { src: string; kind: "band" | "footer"; children?: ReactNode }) => (
  <div className={kind === "band" ? f.band : f.footer} data-el={`${kind}-art`} aria-hidden="true">
    <div className={b.plate}>
      <img src={src} alt="" loading="lazy" />
      {children}
    </div>
  </div>
);

/** Benda kecil yang jatuh pelan: kelopak atau daun. Gambarnya dari variabel --fall-img di CSS tema. */
export const Falling = ({ count = 10 }: { count?: number }) => (
  <div className={f.falling} data-el="falling" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <i
        key={i}
        style={
          {
            "--x": `${(i * 37 + 6) % 97}%`,
            "--t": `${14 + ((i * 5) % 8)}s`,
            "--d": `-${(i * 7) % 17}s`,
            "--s": `${10 + ((i * 3) % 6)}px`,
          } as CSSProperties
        }
      />
    ))}
  </div>
);
