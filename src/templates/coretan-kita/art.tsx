import type { CSSProperties, ReactNode } from "react";
import { mediaUrl } from "@/lib/invitation/format";
import s from "./template.module.css";

/**
 * Coretan spidol (dibuat dengan Figma AI, lihat docs/ASET.md). Setiap file hanya berisi bentuk tintanya dan
 * dipakai sebagai topeng CSS, jadi warnanya mengikuti pilihan warna spidol. Isinya dua gambar berdampingan
 * yang garisnya sedikit beda, ditukar bergantian supaya coretannya tampak hidup.
 */
export const DIR = "/templates/coretan-kita";

/** Tinggi dibagi lebar setiap coretan. */
const RATIO = {
  motor: 0.711, pria: 1, wanita: 1, buket: 1.373, cincin: 0.96, kue: 1.353, kado: 1.03, kucing: 1.2, surat: 1.14,
  sepatu: 0.65, tenda: 0.95, tumpeng: 0.743, speaker: 1.24, buku: 0.803, burung: 0.423,
};
export type DoodleName = keyof typeof RATIO;

export const Doodle = ({ name, width, className = "" }: { name: DoodleName; width?: string; className?: string }) => (
  <span
    className={`${s.doodle} ${className}`}
    style={{ "--img": `url("${DIR}/${name}.webp")`, aspectRatio: `1 / ${RATIO[name]}`, width } as CSSProperties}
    aria-hidden="true"
  />
);

export const Scooter = () => (
  <div className={s.scooter}>
    <span className={s.scooterBody} />
    <Doodle name="motor" />
    <span className={s.wind}>
      <i />
      <i />
      <i />
    </span>
  </div>
);

/** Jalan depan rumah. Gambarnya menyambung, jadi bisa berjalan terus. */
export const Street = () => (
  <div className={s.streetClip}>
    <div className={s.street} data-street="" />
    <div className={s.road} data-street="" />
  </div>
);

/** Vespa yang terus berjalan, dipakai di hitung mundur dan penutup. */
export const Ride = () => (
  <div className={s.ride} aria-hidden="true">
    <Street />
    <div className={s.rideScooter}>
      <Scooter />
    </div>
  </div>
);

/** Foto hitam putih berbingkai garis spidol. */
export const Frame = ({ src, alt = "", lazy, children }: { src?: string; alt?: string; lazy?: boolean; children?: ReactNode }) => (
  <div className={s.frame}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {src ? <img src={mediaUrl(src)} alt={alt} loading={lazy ? "lazy" : undefined} /> : <div className={s.frameDoodle}>{children}</div>}
  </div>
);

const EMPTY: DoodleName[] = ["cincin", "buket", "kue", "kucing", "burung"];

/** Foto yang dijepit di tali. Urutannya: tengah, kanan, kiri, lalu dua di ujung (hanya terlihat di layar lebar). */
export const Rope = ({ photos, alt }: { photos: string[]; alt: string }) => (
  <div className={s.rope}>
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 2C180 62 330 90 500 91S820 60 1020 2" />
    </svg>
    {(photos.length ? photos : EMPTY).map((p, i) => (
      <div key={p} className={s.hang} data-place={i}>
        <div className={s.swing}>
          <i className={s.peg} />
          {photos.length ? (
            <Frame src={p} alt={i ? "" : alt} />
          ) : (
            <Frame>
              <Doodle name={p as DoodleName} width="68%" />
            </Frame>
          )}
        </div>
      </div>
    ))}
  </div>
);

/** Lingkaran spidol yang digambar mengelilingi tanggal. */
export const Circled = ({ children }: { children: ReactNode }) => (
  <p className={s.circled}>
    <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M168 7C92 1 12 14 8 40c-4 25 76 34 148 33s138-12 136-37C290 12 196 3 118 11" />
    </svg>
    {children}
  </p>
);

export const Underline = () => (
  <svg className={s.underline} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength="1" d="M4 13C70 5 190 3 294 8C220 9 130 13 88 20" />
  </svg>
);
