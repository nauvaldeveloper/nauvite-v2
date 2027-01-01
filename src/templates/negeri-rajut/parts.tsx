"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { Cloud, DIR, Valley } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: balon terangkat dan lembah turun menjauh (0 - 1,9 dtk), awan wol lewat sampai
 * menutup layar (0,7 - 1,9 dtk), sampul memudar (1,9 - 2,6 dtk), lalu balon mempelai naik dari awan
 * di halaman pertama (2 - 4,4 dtk).
 */
const OPEN_MS = 2700;

export function Cover({ children, guest }: { children: ReactNode; guest: string }) {
  preload(`${DIR}/balon.webp`, { as: "image", fetchPriority: "high" });
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setGone(true), reduced ? 400 : OPEN_MS);
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <section className={s.cover} data-opened={opened} aria-hidden={opened}>
      <Valley mirror />
      <Cloud className={s.drift1} />
      <Cloud className={s.drift2} />
      <div className={s.lift}>
        <div className={s.balloon}>{children}</div>
      </div>
      <div className={s.garden} aria-hidden="true" />
      <div className={s.label}>
        <p>Kepada Yth.</p>
        <p className={s.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          <IconEnvelope /> Buka undangan
        </button>
      </div>
      <div className={s.mist} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Cloud key={i} className={s.puff} />
        ))}
      </div>
    </section>
  );
}

export function HeroStage({ children }: { children: ReactNode }) {
  const { opened } = useOpening();
  return (
    <section id="awal" className={s.hero} data-opened={opened}>
      {children}
    </section>
  );
}
