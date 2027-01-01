"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { DIR, Scooter, Street } from "./art";
import s from "./template.module.css";

/** Sampul hanya berisi tulisan. Jalan dan vespanya milik halaman pertama yang terlihat di baliknya. */
export function Cover({ children, guest }: { children: ReactNode; guest: string }) {
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <section className={s.cover} data-opened={opened} aria-hidden={opened}>
      <div className={s.coverText}>{children}</div>
      <div className={s.card}>
        <p>Untuk</p>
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

/** Kecepatan jalan sesudah dibuka: [detik, kecepatan]. Ngebut sebentar, lalu berhenti saat vespanya sudah lewat. */
const SPEED = [
  [0, 1],
  [0.9, 3.2],
  [1.5, 2.6],
  [2.7, 0],
];

/**
 * Urutan buka: vespa ngebut keluar layar sambil menarik tali (0,2 - 1,9 dtk), tali berisi foto masuk dari
 * kiri lalu berayun sampai diam (1 - 4,5 dtk), nama muncul (2,3 dtk), tanggal dilingkari (3 dtk).
 */
export function HeroStage({ children }: { children: ReactNode }) {
  preload(`${DIR}/motor.webp`, { as: "image", fetchPriority: "high" });
  const { opened } = useOpening();
  const world = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!opened || !world.current) return;
    const moves = [...world.current.querySelectorAll("[data-street]")].flatMap((el) => el.getAnimations());
    if (!moves.length) return;
    const start = performance.now();
    let id = 0;
    const step = (now: number) => {
      const t = (now - start) / 1000;
      const i = SPEED.findIndex(([at]) => at > t);
      if (i < 0) return moves.forEach((m) => m.pause());
      const [[t0, v0], [t1, v1]] = [SPEED[Math.max(0, i - 1)], SPEED[i]];
      const v = v0 + ((v1 - v0) * Math.max(0, t - t0)) / (t1 - t0 || 1);
      moves.forEach((m) => (m.playbackRate = v));
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [opened]);

  return (
    <section id="awal" className={s.hero} data-opened={opened}>
      {children}
      <div ref={world} className={s.world} aria-hidden="true">
        <Street />
        <div className={s.rider}>
          <span className={s.tow} />
          <Scooter />
        </div>
        <div className={s.passer}>
          <Scooter />
        </div>
      </div>
    </section>
  );
}
