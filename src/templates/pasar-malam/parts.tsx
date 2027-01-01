"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { Backdrop, DIR, Wheel } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: papan nama terangkat dan tamu berjalan mendekati bianglala (0 - 1,7 dtk),
 * sampul memudar (1,3 - 2 dtk), lalu gondola turun di halaman pertama (1,5 - 3,9 dtk).
 */
const OPEN_MS = 2100;

export function Cover({ children, guest, couple }: { children: ReactNode; guest: string; couple: string }) {
  preload(`${DIR}/papan.webp`, { as: "image", fetchPriority: "high" });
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
      <Backdrop />
      <Wheel couple={couple} />
      <div className={s.front} aria-hidden="true" />
      <div className={s.board}>{children}</div>
      <div className={s.coverBottom}>
        <p>Kepada Yth.</p>
        <p className={s.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          <IconEnvelope /> Masuk pasar malam
        </button>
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
