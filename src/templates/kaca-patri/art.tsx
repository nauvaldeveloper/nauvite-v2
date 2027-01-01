import { mediaUrl } from "@/lib/invitation/format";
import s from "./template.module.css";

/** Gambar kaca tema Kaca Patri (dibuat dengan Figma AI, lihat docs/ASET.md). */
export const DIR = "/templates/kaca-patri";

export type Place = "islami" | "kristen" | "taman";
const BUILDING = { islami: "masjid", kristen: "gereja", taman: null } as const;

/* eslint-disable @next/next/no-img-element */

/** Taman dengan matahari terbit, dan bangunannya kalau ada. */
export const Garden = ({ place, lazy }: { place: Place; lazy?: boolean }) => (
  <div className={s.garden} aria-hidden="true">
    <img className={s.view} src={`${DIR}/latar.webp`} alt="" loading={lazy ? "lazy" : undefined} />
    <span className={s.rays} />
    {BUILDING[place] ? (
      <img className={s.building} data-place={place} src={`${DIR}/${BUILDING[place]}.webp`} alt="" loading={lazy ? "lazy" : undefined} />
    ) : null}
  </div>
);

/** Foto mempelai di dalam jendela lengkung. Tanpa foto, huruf depan namanya yang tampil. */
export const WindowPortrait = ({ image, name }: { image?: string; name: string }) => (
  <div className={s.portrait}>
    {image ? (
      <img className={s.portraitPhoto} src={mediaUrl(image)} alt={name} loading="lazy" />
    ) : (
      <span className={s.portraitLetter} aria-hidden="true">
        {name.charAt(0)}
      </span>
    )}
    <img className={s.portraitArch} src={`${DIR}/lengkung.webp`} alt="" loading="lazy" />
  </div>
);
