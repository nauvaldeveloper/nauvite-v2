"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import { IconEnvelope } from "@/components/invitation/icons";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: plakat dan tulisan memudar, lukisan mendekat (0,1 - 1,2 dtk),
 * layar menggelap penuh (0,6 - 1,15 dtk). Di halaman pertama lampu galeri lalu menyala berkedip.
 */
const OPEN_MS = 1250;

/** Lampu sorot di rel langit-langit. */
function Lamps() {
  return (
    <div className={s.lamps} aria-hidden="true">
      <span className={s.track} />
      <span className={s.lamp} style={{ left: "18%" }} />
      <span className={s.lamp} style={{ left: "50%" }} />
      <span className={s.lamp} style={{ left: "82%" }} />
    </div>
  );
}

/**
 * Sampul: lukisan close-up (foto pengantin) dalam bingkai emas tebal di bawah lampu sorot,
 * plakat kuningan berisi nama dan tanggal, lalu nama tamu. Saat dibuka lukisan mendekat dan lampu padam.
 */
export function Cover({ children, guest, photo }: { children: ReactNode; guest: string; photo?: string }) {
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
      <span className={s.coverSpot} aria-hidden="true" />
      <span className={s.grain} aria-hidden="true" />
      <p className={`${s.kicker} ${s.coverText}`}>Pameran tunggal</p>
      <div className={s.closeFrame}>
        <div className={s.closeInner}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" fetchPriority="high" />
          ) : (
            <div className={s.blank} />
          )}
        </div>
      </div>
      <div className={s.brass}>{children}</div>
      <div className={s.coverGuest}>
        <p>Kepada Yth.</p>
        <p>{guest}</p>
      </div>
      <button type="button" className={`${s.button} ${s.coverButton}`} onClick={open} disabled={opened}>
        <IconEnvelope /> Buka undangan
      </button>
      <span className={s.dim} aria-hidden="true" />
    </section>
  );
}

/** Halaman pertama: ruang galeri yang lampunya menyala setelah undangan dibuka. */
export function HeroStage({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const { opened } = useOpening();
  return (
    <section id={id} className={className} data-opened={opened}>
      <Lamps />
      {children}
      <span className={s.lightsOff} aria-hidden="true" />
    </section>
  );
}
