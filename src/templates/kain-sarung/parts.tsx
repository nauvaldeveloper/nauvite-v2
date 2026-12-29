"use client";

import { useEffect, useState, type ReactNode } from "react";
import { IconEnvelope } from "@/components/invitation/icons";
import { useOpening } from "@/components/invitation/opening";
import { Cloth, Songkok, Tumpal } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: label dan nama tamu terangkat (0 - 0,45 dtk), dua belah kain tersibak
 * ke kiri dan kanan sambil berlipat (0,25 - 1,7 dtk), pemandangan di baliknya bergerak masuk.
 */
const OPEN_MS = 1900;

export function Cover({ children, to, guest }: { children: ReactNode; to: string; guest: string }) {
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
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`${s.half} ${s[side]}`} aria-hidden="true">
          <Cloth id={`ks-kain-${side}`} className={s.cloth} />
          <span className={s.folds} />
          <Tumpal id={`ks-tumpal-${side}`} className={s.edge} vertical />
        </div>
      ))}
      <div className={s.coverBody}>
        <div className={s.labelWrap}>
          <Songkok className={s.songkok} />
          <div className={s.label}>{children}</div>
        </div>
        <div className={s.tag}>
          <p>{to}</p>
          <p className={s.tagName}>{guest}</p>
        </div>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          <IconEnvelope /> Buka undangan
        </button>
      </div>
    </section>
  );
}

export function HeroStage({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const { opened } = useOpening();
  return (
    <section id={id} className={className} data-opened={opened}>
      {children}
    </section>
  );
}
