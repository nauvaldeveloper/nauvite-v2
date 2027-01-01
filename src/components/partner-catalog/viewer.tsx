"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrowLeft, IconHeart } from "@/components/invitation/icons";
import type { CatalogDemo } from "@/lib/demos";
import s from "./catalog.module.css";
import { choiceName, samplePath, type Choice, type Names } from "./picks";

/**
 * Contoh undangan yang hidup, dibuka di atas katalog supaya calon klien tidak berpindah halaman.
 * Di HP memenuhi layar, di laptop tampil dalam bingkai HP.
 */
export function Viewer({
  choice,
  names,
  partner,
  picked,
  onPick,
  onColor,
  onStep,
  onClose,
}: {
  choice: Choice;
  names: Names | null;
  partner: { slug: string };
  picked: boolean;
  onPick: () => void;
  onColor: (demo: CatalogDemo) => void;
  onStep: (by: number) => void;
  onClose: () => void;
}) {
  const { item, demo } = choice;
  const src = samplePath(choice, partner.slug, names, true);
  const [loaded, setLoaded] = useState<string | null>(null);
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const resize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", resize);
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener("resize", resize);
      before?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onStep]);

  const desktop = size.w >= 1024;
  const scale = Math.min((size.h - 76) / 844, 0.95);

  const frame = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={demo.cover} alt="" className="absolute inset-0 size-full object-cover" />
      {loaded === src ? null : (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-ink/85 py-4 text-center text-[15px] font-semibold text-[#f6f1e7]">
          Membuka contoh...
        </p>
      )}
      {/* key: bingkai dibuat baru tiap ganti tema, jadi tombol Kembali tetap menutup contoh, bukan mundur ke tema sebelumnya. */}
      <iframe
        key={src}
        src={src}
        onLoad={() => setLoaded(src)}
        title={`Contoh undangan ${choiceName(choice)}`}
        allow="autoplay"
        className="absolute left-0 top-0 origin-top-left border-0"
        style={{
          ...(desktop ? { width: 390, height: 844, transform: `scale(${scale})` } : { width: "100%", height: "100%" }),
          visibility: loaded === src ? "visible" : "hidden",
        }}
      />
    </>
  );

  const colors =
    item.demos.length > 1 ? (
      <div className="-ml-1.5 flex" role="group" aria-label="Pilihan warna">
        {item.demos.map((d) => (
          <button key={d.slug} type="button" onClick={() => onColor(d)} aria-label={d.label} aria-pressed={d.slug === demo.slug} title={d.label} className={`grid place-items-center ${desktop ? "size-11" : "h-9 w-8"}`}>
            <span
              className={`rounded-full ring-offset-2 ring-offset-ink ${desktop ? "size-7" : "size-5"} ${d.slug === demo.slug ? "ring-2 ring-gold" : "ring-1 ring-white/40"}`}
              style={{ background: `linear-gradient(135deg, ${d.color} 50%, ${d.accent} 50%)` }}
            />
          </button>
        ))}
      </div>
    ) : null;

  const pick = (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={picked}
      className={`${s.heart} inline-flex flex-none items-center justify-center gap-2 rounded-full px-5 py-3 text-[15.5px] font-semibold transition-colors ${
        picked ? "bg-[#a63d3f] text-white" : "bg-gold text-ink hover:brightness-105"
      }`}
    >
      <IconHeart className="text-[20px]" /> {picked ? "Dipilih" : "Pilih"}
    </button>
  );

  return (
    <div role="dialog" aria-modal="true" aria-label={`Contoh ${choiceName(choice)}`} className={`${s.viewer} fixed inset-0 z-[60] bg-ink text-[#f3eee5]`}>
      {desktop ? (
        <div className="mx-auto grid h-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-14 px-8">
          <div className="max-w-sm">
            <button ref={closeRef} type="button" onClick={onClose} className="inline-flex items-center gap-2 py-2 text-[15px] font-semibold text-[#c9d2cc] hover:text-white">
              <IconArrowLeft className="text-[19px]" /> Kembali ke katalog
            </button>
            <h2 className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight">{item.name}</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#d5dcd6]">{item.description}</p>
            {colors ? (
              <div className="mt-6">
                {colors}
                <p className="mt-1 text-[14.5px] text-[#c9d2cc]">{demo.label}</p>
              </div>
            ) : null}
            <div className="mt-8">{pick}</div>
          </div>
          <div className="rounded-[46px] bg-black p-[9px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/15">
            <div className="relative overflow-hidden rounded-[38px]" style={{ width: 390 * scale, height: 844 * scale }}>{frame}</div>
          </div>
          <div className="flex justify-end gap-3 text-[15px] font-semibold">
            <button type="button" onClick={() => onStep(-1)} className="rounded-full border border-white/25 px-5 py-3 hover:border-white/60">Sebelumnya</button>
            <button type="button" onClick={() => onStep(1)} className="rounded-full border border-white/25 px-5 py-3 hover:border-white/60">Tema berikutnya</button>
          </div>
        </div>
      ) : (
        <div className="flex h-[100dvh] flex-col">
          <div className="relative min-h-0 flex-1 overflow-hidden">{frame}</div>
          <div className="flex items-center gap-2 px-2.5 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5">
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Kembali ke katalog" className="grid size-12 flex-none place-items-center rounded-full text-[24px] hover:bg-white/10">
              <IconArrowLeft />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[18px] font-medium leading-tight">{item.name}</p>
              {colors}
            </div>
            {pick}
          </div>
        </div>
      )}
    </div>
  );
}
