"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import { Balloon, Bunting, Burst, Drape, PartyCake, World, type Scene, type Stickers } from "./art";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: api lilin padam dan berasap (0 - 0,4 dtk), karakternya melompat ke atas
 * kue bersama konfeti (0,42 - 1,5 dtk), lalu lingkaran warna halaman membesar dari kue sampai menutup layar (1,95 - 2,7 dtk) dan memudar ke halaman pertama.
 */
const OPEN_MS = 3250;

export function Cover({ children, to, guest, k, age, stickers }: { children: ReactNode; to: string; guest: string; k: Scene; age: string; stickers?: Stickers }) {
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
      <World k={k} />
      {/* Di HP cukup satu untai, di layar lebar tiga supaya benderanya tidak membesar. */}
      <div className={s.buntings}>
        {[0, 1, 2].map((i) =>
          k === "stiker" ? <Drape key={i} /> : <Bunting key={i} />,
        )}
      </div>
      <Balloon className={s.balloon1} tone={1} i={0} />
      <Balloon className={s.balloon2} tone={2} i={1} />
      <Balloon className={s.balloon3} tone={0} i={2} />
      <div className={s.coverBody}>
        <div className={s.coverText}>{children}</div>
        {/* Kuenya juga bisa diketuk, tombol di bawah tetap jalan utama. */}
        <div className={s.boxWrap} onClick={open}>
          <div className={s.boxFit}>
            <PartyCake k={k} age={age} stickers={stickers} />
            <p className={s.tag} data-long={guest.length > 32}>
              <span>{to}</span>
              <strong>{guest}</strong>
            </p>
          </div>
          {opened ? <Burst /> : null}
        </div>
        <button type="button" className={s.openButton} onClick={open} disabled={opened}>
          <svg viewBox="0 0 28 20" width="26" height="19" aria-hidden="true">
            <path d="M2 7H16C20 7 20 1.5 16.5 1.5C14.5 1.5 13.6 3 14 4.4M2 11H23C27.5 11 27.5 17 23.5 17C21.5 17 20.6 15.5 21 14.2M2 15H13C16 15 16 19 13.4 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          Tiup lilinnya
        </button>
      </div>
      <span className={s.iris} aria-hidden="true" />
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
