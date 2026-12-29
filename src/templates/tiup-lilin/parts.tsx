"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import { Balloon, Bunting, Cake, Confetti } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: api lilin padam satu per satu dan berasap (0 - 0,6 dtk), konfeti jatuh
 * (0,5 dtk), lalu krim warna halaman meleleh dari atas menutup layar (1,5 - 2,6 dtk).
 * Setelah tertutup, sampul dilepas dan krim itu tersingkap ke foto di halaman pertama.
 */
const OPEN_MS = 2650;

export function Cover({ children, to, guest, age }: { children: ReactNode; to: string; guest: string; age: string }) {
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
      <div className={s.wall} aria-hidden="true" />
      {/* Di HP cukup satu untai, di layar lebar empat supaya benderanya tidak membesar. */}
      <div className={s.buntings}>
        {[0, 1, 2, 3].map((i) => (
          <Bunting key={i} />
        ))}
      </div>
      <Balloon className={s.coverBalloon1} tone={0} i={0} />
      <Balloon className={s.coverBalloon2} tone={2} i={1} />
      <Balloon className={s.coverBalloon3} tone={1} i={2} />
      <Balloon className={s.coverBalloon4} tone={3} i={3} />
      <div className={s.table} aria-hidden="true" />
      <div className={s.coverBody}>
        <div className={s.coverText}>{children}</div>
        {/* Kuenya juga bisa diketuk, tombol di bawah tetap jalan utama. */}
        <div className={s.cakeWrap} onClick={open}>
          <Cake age={age} className={s.cake} />
        </div>
        <div className={s.coverFoot}>
          <p className={s.coverGuest}>
            {to} <strong>{guest}</strong>
          </p>
          <button type="button" className={s.blow} onClick={open} disabled={opened}>
            <svg viewBox="0 0 28 20" width="26" height="19" aria-hidden="true">
              <path d="M2 7H16C20 7 20 1.5 16.5 1.5C14.5 1.5 13.6 3 14 4.4M2 11H23C27.5 11 27.5 17 23.5 17C21.5 17 20.6 15.5 21 14.2M2 15H13C16 15 16 19 13.4 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Tiup lilin, buka undangan
          </button>
        </div>
      </div>
      {opened ? <Confetti className={s.burst} count={46} /> : null}
      <div className={s.melt} aria-hidden="true" />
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
