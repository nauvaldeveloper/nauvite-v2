"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: nama memudar dan garis wajah berjalan keluar ke kanan (0 - 1,1 dtk), garis yang sama masuk
 * lagi dari kiri membentuk lengkungan (0,7 - 2,5 dtk), foto muncul di dalamnya (1,7 - 3 dtk), lalu nama (2,3 dtk).
 */
const OPEN_MS = 1200;

export function Cover({ art, names, guest }: { art: ReactNode; names: ReactNode; guest: string }) {
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setGone(true), OPEN_MS);
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <section className={s.cover} data-opened={opened} aria-hidden={opened}>
      <p className={s.kicker}>Undangan pernikahan</p>
      {art}
      {names}
      <div className={s.card}>
        <p>Untuk</p>
        <p className={s.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          Buka undangan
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
