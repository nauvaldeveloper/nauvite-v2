"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import b from "./base.module.css";

/**
 * Sampul tembus pandang: yang terlihat di baliknya adalah halaman pertama itu sendiri dalam keadaan tertutup.
 * Saat dibuka, tulisannya memudar dan adegan di halaman pertama berjalan, jadi tidak ada pergantian gambar.
 */
export function Cover({ children, guest, button, icon }: { children: ReactNode; guest: string; button: string; icon: ReactNode }) {
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <section className={b.cover} data-el="cover" data-opened={opened} aria-hidden={opened}>
      <div className={b.coverHead} data-el="cover-head">
        {children}
      </div>
      <div className={b.card} data-el="card">
        <p>Kepada Yth.</p>
        <p className={b.guest} style={{ "--len": guest.length } as CSSProperties}>
          {guest}
        </p>
        <button type="button" className={b.openButton} onClick={open} disabled={opened}>
          {icon} {button}
        </button>
      </div>
    </section>
  );
}

export function HeroStage({ children }: { children: ReactNode }) {
  const { opened } = useOpening();
  const gauge = useRef<HTMLSpanElement>(null);

  // Tinggi panggung dikunci saat dibuka. Di HP, bilah alamat browser mengecil saat digulir dan mengubah tinggi layar;
  // tanpa dikunci, seluruh adegan bisa ikut berubah ukuran. Dihitung ulang hanya kalau lebar layarnya berubah.
  useEffect(() => {
    const root = gauge.current?.closest<HTMLElement>("[data-moving]");
    if (!opened || !root) return;
    let width = window.innerWidth;
    const lock = () => root.style.setProperty("--hh", `${gauge.current?.offsetHeight ?? 600}px`);
    const resize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      root.style.removeProperty("--hh");
      lock();
    };
    lock();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [opened]);

  return (
    <section id="awal" className={b.hero} data-el="hero" data-opened={opened}>
      <span ref={gauge} className={b.gauge} />
      {children}
    </section>
  );
}
