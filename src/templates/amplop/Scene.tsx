import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import type { StageTheme } from "../panggung/Stage";
import s from "./amplop.module.css";

/**
 * Adegan tema amplop (Beludru, Taman, Ukir): amplop di atas kain, tutupnya berputar terbuka, lalu kartu foto naik.
 * Semua lapisan gambar memakai bingkai yang sama (2,5 x 3 satuan), jadi cukup ditumpuk tanpa diatur satu per satu.
 */

/* eslint-disable @next/next/no-img-element */

type Parts = {
  dir: string;
  /** Pengikat di atas tutup: benang, tali, atau medali. Digambar di atas amplop yang masih tertutup. */
  tie?: ReactNode;
  /** Bagian yang menempel di tutup dan ikut berputar, mis. medali inisial. */
  onFlap?: (initials: [string, string]) => ReactNode;
  /** Bunga di saku depan. */
  flowers: ReactNode;
  /** Bunga di atas kain, menyingkir saat amplop dibuka. */
  corners?: ReactNode;
};

export const envelopeScene = ({ dir, tie, onFlap, flowers, corners }: Parts): StageTheme["scene"] =>
  function scene(photo, initials) {
    return (
      <div className={s.scene}>
        <div className={`${b.plate} ${s.cloth}`}>
          <img src={`${dir}/kain.webp`} alt="" fetchPriority="high" />
        </div>
        {corners}
        <div className={s.envelope}>
          <img className={s.layer} src={`${dir}/belakang.webp`} alt="" />
          <img className={`${s.layer} ${s.liner}`} src={`${dir}/dalam.webp`} alt="" />
          <div className={s.slot}>
            <div className={s.photoCard}>
              <div className={s.photo}>{photo}</div>
            </div>
          </div>
          <img className={s.layer} src={`${dir}/saku.webp`} alt="" />
          <div className={`${s.layer} ${s.flap}`}>
            <img className={s.layer} src={`${dir}/tutup.webp`} alt="" />
            {onFlap?.(initials)}
          </div>
          {flowers}
          {tie}
        </div>
        <div className={s.petals} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      </div>
    );
  };

/** Foto mempelai yang terselip di saku amplop. */
export const PocketFrame = ({ dir, children }: { dir: string; children?: ReactNode }) => (
  <>
    <img className={s.pocketBack} src={`${dir}/belakang.webp`} alt="" loading="lazy" />
    <span className={s.pocketFront} aria-hidden="true">
      <img src={`${dir}/saku.webp`} alt="" loading="lazy" />
      {children}
    </span>
  </>
);

/** Penutup: amplopnya tertutup lagi di atas kain yang sama. */
export const ClosedEnvelope = ({ dir }: { dir: string }) => (
  <div className={s.footerArt} aria-hidden="true">
    <div className={`${b.plate} ${s.cloth}`}>
      <img src={`${dir}/kain.webp`} alt="" loading="lazy" />
    </div>
    <img className={s.sealed} src={`${dir}/utuh.webp`} alt="" loading="lazy" />
  </div>
);

export const IconEnvelope = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="1.6" />
    <path d="m3.6 6.6 8.4 7 8.4-7" />
  </svg>
);
