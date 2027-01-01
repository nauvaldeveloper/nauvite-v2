"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { DIR, Gazebo, Lake, Petals, PhotoArch, Swans } from "./art";
import s from "./template.module.css";

/**
 * Dengan foto: nama di medali memudar sehingga fotonya terlihat (0 - 0,7 dtk), lalu foto itu turun sekali jalan
 * sambil berubah dari lingkaran jadi lengkungan di halaman pertama (0,55 - 2,35 dtk), lihat glide().
 *
 * Tanpa foto: medali terangkat, tirai wisteria terbuka, gazebo mendekat, sampul memudar (2,5 dtk).
 */
const OPEN_MS = { photo: 2450, painting: 2600 };

/** Bagian foto yang terlihat di medali, dihitung dari atas (0 - 1). */
const FACE_TOP = 0.05;

/**
 * Foto di sampul sebenarnya sudah duduk di tempat akhirnya. Di sini ia ditarik ke lingkaran medali, lalu
 * dilepas pelan. Hanya transform dan clip-path yang bergerak, jadi tidak tersendat.
 */
function glide(stage: HTMLElement, medal: HTMLElement) {
  const photo = stage.querySelector<HTMLElement>("[data-photo-box]");
  if (!photo) return;
  const from = medal.getBoundingClientRect();
  const to = photo.getBoundingClientRect();
  const box = stage.getBoundingClientRect();
  const size = to.width;
  const top = to.height * FACE_TOP;
  const centre = { x: to.left + size / 2, y: to.top + top + size / 2 };
  const scale = (from.width * 0.875) / size;
  const x = from.left + from.width * 0.505 - centre.x;
  const y = from.top + from.height * 0.483 - centre.y;
  const timing: KeyframeAnimationOptions = { duration: 1800, delay: 550, easing: "cubic-bezier(0.5, 0, 0.15, 1)", fill: "both" };

  stage.style.transformOrigin = `${centre.x - box.left}px ${centre.y - box.top}px`;
  stage.animate([{ transform: `translate(${x}px, ${y}px) scale(${scale})` }, { transform: "none" }], timing);
  const r = size / 2;
  photo.animate(
    [
      { clipPath: `inset(${top}px 0px ${to.height - top - size}px 0px round ${r}px ${r}px ${r}px ${r}px / ${r}px ${r}px ${r}px ${r}px)` },
      { clipPath: `inset(0px 0px 0px 0px round ${r}px ${r}px 0px 0px / ${to.height / 4}px ${to.height / 4}px 0px 0px)` },
    ],
    timing,
  );
}

export function Cover({ children, guest, photo }: { children: ReactNode; guest: string; photo?: string }) {
  preload(`${DIR}/medali${photo ? "-bingkai" : ""}.webp`, { as: "image", fetchPriority: "high" });
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const medal = useRef<HTMLDivElement>(null);
  const duration = photo ? OPEN_MS.photo : OPEN_MS.painting;

  useEffect(() => {
    if (!opened) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && stage.current && medal.current) glide(stage.current, medal.current);
    const id = setTimeout(() => setGone(true), reduced ? 400 : duration);
    return () => clearTimeout(id);
  }, [opened, duration]);

  if (gone) return null;

  /* eslint-disable @next/next/no-img-element */
  return (
    <section className={s.cover} data-opened={opened} data-photo={Boolean(photo)} aria-hidden={opened}>
      <div className={s.scene}>
        <Lake />
        {photo ? (
          <Swans />
        ) : (
          <div className={s.far}>
            <Gazebo />
          </div>
        )}
        <div className={s.bank} aria-hidden="true" />
        <div className={`${s.vine} ${s.vineLeft}`} aria-hidden="true" />
        <div className={`${s.vine} ${s.vineRight}`} aria-hidden="true" />
      </div>
      {photo ? (
        <div className={s.column} aria-hidden="true">
          <div ref={stage} className={s.near}>
            <PhotoArch photo={photo} />
          </div>
        </div>
      ) : null}
      <div ref={medal} className={s.medal}>
        {photo ? (
          <>
            <div className={s.paper} />
            <img className={s.ring} src={`${DIR}/medali-bingkai.webp`} alt="" />
          </>
        ) : null}
        <div className={s.medalText}>{children}</div>
      </div>
      <Petals />
      <div className={s.card}>
        <p>Kepada Yth.</p>
        <p className={s.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          <IconEnvelope /> Buka undangan
        </button>
      </div>
    </section>
  );
}

export function HeroStage({ children, photo }: { children: ReactNode; photo: boolean }) {
  const { opened } = useOpening();
  return (
    <section id="awal" className={s.hero} data-opened={opened} data-photo={photo}>
      {children}
    </section>
  );
}
