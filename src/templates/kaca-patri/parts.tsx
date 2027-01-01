"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { useOpening } from "@/components/invitation/opening";
import { DIR } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: papan nama memudar (0 - 0,5 dtk), cahaya menyala di celah pintu (0,2 - 1 dtk),
 * kedua daun pintu berayun terbuka (0,6 - 2,6 dtk), dan silau mataharinya menipis (1 - 3 dtk).
 */
const OPEN_MS = 3100;

export function Cover({ children, guest }: { children: ReactNode; guest: string }) {
  preload(`${DIR}/pintu.webp`, { as: "image", fetchPriority: "high" });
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
      <span className={s.glare} />
      <div className={s.doors}>
        <span className={s.leaf} />
        <span className={`${s.leaf} ${s.leafRight}`} />
      </div>
      <span className={s.gap} />
      <div className={s.arch}>
        {children}
        <p className={s.to}>Kepada Yth.</p>
        <p className={s.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          Buka pintunya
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
