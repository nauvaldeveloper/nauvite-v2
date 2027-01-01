import { mediaUrl } from "@/lib/invitation/format";
import s from "./template.module.css";

/** Lukisan cat air tema Danau Angsa (dibuat dengan Figma AI, lihat docs/ASET.md). */
export const DIR = "/templates/danau-angsa";

/* eslint-disable @next/next/no-img-element */

const LakeImage = ({ lazy }: { lazy?: boolean }) => (
  <picture>
    <source media="(min-aspect-ratio: 1/1)" srcSet={`${DIR}/danau-lebar.webp`} />
    <img src={`${DIR}/danau.webp`} alt="" loading={lazy ? "lazy" : undefined} fetchPriority={lazy ? undefined : "high"} />
  </picture>
);

/** Danau. Airnya beriak karena salinan gambar yang dipotong garis-garis tipis bergeser pelan di atasnya. */
export const Lake = ({ lazy }: { lazy?: boolean }) => (
  <div className={s.lake} aria-hidden="true">
    <LakeImage lazy={lazy} />
    <div className={s.water}>
      <LakeImage lazy={lazy} />
    </div>
    <div className={s.glints}>
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  </div>
);

export const Gazebo = () => (
  <>
    <img className={s.reflection} src={`${DIR}/gazebo.webp`} alt="" />
    <img className={s.gazebo} src={`${DIR}/gazebo.webp`} alt="" />
  </>
);

/** Foto pasangan di lengkung bunga yang berdiri di atas tangga batu, di halaman pertama. */
export const PhotoArch = ({ photo, alt = "" }: { photo: string; alt?: string }) => (
  <>
    <img className={s.steps} src={`${DIR}/tangga.webp`} alt="" />
    <div className={s.arch}>
      <img className={s.portraitPhoto} src={photo} alt={alt} data-photo-box="" />
      <img className={s.window} src={`${DIR}/jendela.webp`} alt="" />
    </div>
  </>
);

/** Dua angsa yang berenang mendekat sampai berhadapan di tengah. */
export const Swans = () => (
  <div className={s.swans} aria-hidden="true">
    {[s.swanLeft, s.swanRight].map((side) => (
      <div key={side} className={`${s.swan} ${side}`}>
        <div className={s.swanBody}>
          <span className={s.ripple} />
          <img className={s.swanShade} src={`${DIR}/angsa.webp`} alt="" />
          <img className={s.swanImage} src={`${DIR}/angsa.webp`} alt="" />
        </div>
      </div>
    ))}
  </div>
);

/** Kelopak yang jatuh dan dua kupu-kupu. */
export const Petals = () => (
  <div className={s.petals} aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => (
      <i key={i} />
    ))}
    <span className={s.butterfly}>
      <img src={`${DIR}/kupu.webp`} alt="" />
    </span>
    <span className={s.butterfly}>
      <img src={`${DIR}/kupu.webp`} alt="" />
    </span>
  </div>
);

/** Foto mempelai di jendela lengkung berbunga. Tanpa foto, huruf depan namanya yang tampil. */
export const WindowPortrait = ({ image, name }: { image?: string; name: string }) => (
  <div className={s.portrait}>
    {image ? (
      <img className={s.portraitPhoto} src={mediaUrl(image)} alt={name} loading="lazy" />
    ) : (
      <span className={`${s.portraitPhoto} ${s.portraitLetter}`} aria-hidden="true">
        {name.charAt(0)}
      </span>
    )}
    <img className={s.window} src={`${DIR}/jendela.webp`} alt="" loading="lazy" />
  </div>
);
