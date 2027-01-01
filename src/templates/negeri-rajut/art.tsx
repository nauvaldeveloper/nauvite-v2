import { mediaUrl } from "@/lib/invitation/format";
import s from "./template.module.css";

/** Gambar rajutan tema Negeri Rajut (dibuat dengan Figma AI, lihat docs/ASET.md). */
export const DIR = "/templates/negeri-rajut";

/* eslint-disable @next/next/no-img-element */

/** Lembah sawah. Cerminannya di atas menyambung langit saat pemandangan turun waktu undangan dibuka. */
export const Valley = ({ lazy, mirror }: { lazy?: boolean; mirror?: boolean }) => (
  <div className={s.valley} aria-hidden="true">
    {mirror ? <ValleyImage flip /> : null}
    <ValleyImage lazy={lazy} />
  </div>
);

const ValleyImage = ({ lazy, flip }: { lazy?: boolean; flip?: boolean }) => (
  <picture className={flip ? s.flip : undefined}>
    <source media="(min-aspect-ratio: 1/1)" srcSet={`${DIR}/lembah-lebar.webp`} />
    <img src={`${DIR}/lembah.webp`} alt="" loading={lazy ? "lazy" : undefined} fetchPriority={lazy ? undefined : "high"} />
  </picture>
);

/** Langit di atas awan dengan matahari rajut. */
export const Sky = ({ lazy }: { lazy?: boolean }) => (
  <div className={s.sky} aria-hidden="true">
    <img src={`${DIR}/awan-langit.webp`} alt="" loading={lazy ? "lazy" : undefined} />
  </div>
);

export const Cloud = ({ className }: { className: string }) => (
  <img className={`${s.cloud} ${className}`} src={`${DIR}/awan.webp`} alt="" aria-hidden="true" />
);

/** Foto mempelai di dalam lingkaran bunga rajut. Tanpa foto, huruf depan namanya yang tampil. */
export const WreathPortrait = ({ image, name }: { image?: string; name: string }) => (
  <div className={s.portrait}>
    {image ? (
      <img className={s.portraitPhoto} src={mediaUrl(image)} alt={name} loading="lazy" />
    ) : (
      <span className={s.portraitLetter} aria-hidden="true">
        <span className={s.yarn}>{name.charAt(0)}</span>
      </span>
    )}
    <img className={s.wreath} src={`${DIR}/bingkai.webp`} alt="" loading="lazy" />
  </div>
);
