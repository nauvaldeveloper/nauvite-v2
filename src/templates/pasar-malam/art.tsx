import type { CSSProperties } from "react";
import { mediaUrl } from "@/lib/invitation/format";
import s from "./template.module.css";

/** Gambar tanah liat tema Pasar Malam (dibuat dengan Figma AI, lihat docs/ASET.md). */
export const DIR = "/templates/pasar-malam";

/* eslint-disable @next/next/no-img-element */

export const Backdrop = ({ lazy }: { lazy?: boolean }) => (
  <picture className={s.backdrop}>
    <source media="(min-aspect-ratio: 1/1)" srcSet={`${DIR}/latar-lebar.webp`} />
    <img src={`${DIR}/latar.webp`} alt="" loading={lazy ? "lazy" : undefined} fetchPriority={lazy ? undefined : "high"} />
  </picture>
);

/** Bianglala: rodanya berputar, gondolanya selalu tegak. Gondola pertama membawa kedua mempelai. */
export const Wheel = ({ couple }: { couple: string }) => (
  <div className={s.wheel} aria-hidden="true">
    <img className={s.stand} src={`${DIR}/kaki.webp`} alt="" />
    <div className={s.spin}>
      <img className={s.rim} src={`${DIR}/roda.webp`} alt="" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = ((i * 45 - 90) * Math.PI) / 180;
        return (
          <span
            key={i}
            className={s.seat}
            style={{ left: `${(50 + 45 * Math.cos(a)).toFixed(2)}%`, top: `${(50 + 45 * Math.sin(a)).toFixed(2)}%` } as CSSProperties}
          >
            <img className={i === 1 ? s.seatCouple : undefined} src={`${DIR}/${i === 1 ? `gondola-${couple}` : "gondola"}.webp`} alt="" />
          </span>
        );
      })}
    </div>
  </div>
);

/** Foto mempelai di tengah roda bianglala kecil. Tanpa foto, huruf depan namanya yang tampil. */
export const WheelPortrait = ({ image, name }: { image?: string; name: string }) => (
  <div className={s.portrait}>
    <img className={s.portraitRim} src={`${DIR}/roda.webp`} alt="" loading="lazy" />
    {image ? (
      <img className={s.portraitPhoto} src={mediaUrl(image)} alt={name} loading="lazy" />
    ) : (
      <span className={s.portraitLetter} aria-hidden="true">
        {name.charAt(0)}
      </span>
    )}
  </div>
);
