"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui";
import { getFocus, stripFocus, withFocus, type Focus } from "@/lib/invitation/focus";
import { mediaUrl } from "@/lib/invitation/format";

/** Bentuk bingkai yang dipakai tema-tema, untuk pratinjau hasil potongan. */
const FRAMES = [
  { label: "Layar penuh", ratio: "9 / 16" },
  { label: "Potret", ratio: "4 / 5" },
  { label: "Kotak", ratio: "1 / 1" },
  { label: "Lebar", ratio: "16 / 9" },
];

/**
 * Jendela memilih titik fokus foto: ketuk atau geser penanda ke bagian terpenting
 * (biasanya wajah). Hasilnya path foto dengan fragmen #f=x-y (lihat lib/invitation/focus.ts).
 */
export function FocusPicker({ value, onSave, onClose }: { value: string; onSave: (next: string) => void; onClose: () => void }) {
  const [focus, setFocus] = useState<Focus>(getFocus(value) ?? { x: 50, y: 50 });
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const src = mediaUrl(stripFocus(value));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function place(e: PointerEvent) {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setFocus({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  }

  const pos = `${focus.x}% ${focus.y}%`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Atur titik fokus foto"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[94svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-card p-5 shadow-2xl sm:rounded-3xl sm:p-7"
      >
        <h2 className="font-display text-2xl font-medium tracking-tight">Atur titik fokus</h2>
        <p className="mt-1 text-[14px] text-muted">
          Ketuk bagian foto yang harus selalu terlihat, biasanya wajah. Setiap tema memotong foto dengan bentuk berbeda, dan bagian ini akan dijaga tetap di dalam bingkai.
        </p>

        <div className="mt-5 grid gap-6 md:grid-cols-[1fr_220px]">
          <div className="grid place-items-center rounded-2xl bg-[#f7f3eb] p-2">
            <div
              ref={box}
              className="relative inline-block cursor-crosshair touch-none select-none"
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                place(e);
              }}
              onPointerMove={(e) => dragging.current && place(e)}
              onPointerUp={() => (dragging.current = false)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" draggable={false} className="block max-h-[42svh] w-auto md:max-h-[52svh] max-w-full rounded-lg" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_1.5px_rgb(23_38_31/0.55),0_4px_14px_rgb(0_0_0/0.35)]"
                style={{ left: `${focus.x}%`, top: `${focus.y}%` }}
              >
                <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
              </span>
            </div>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-muted">Contoh hasil di bingkai tema</p>
            <div className="mt-3 grid max-w-[300px] grid-cols-3 items-end gap-2 md:max-w-none">
              {FRAMES.map((f) => (
                <figure key={f.label} className={f.ratio === "16 / 9" ? "col-span-3" : undefined}>
                  <div className="overflow-hidden rounded-lg bg-[#f7f3eb]" style={{ aspectRatio: f.ratio }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="size-full object-cover transition-[object-position] duration-300" style={{ objectPosition: pos }} />
                  </div>
                  <figcaption className="mt-1 text-[11px] text-muted">{f.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setFocus({ x: 50, y: 50 })} className="rounded-full px-3 py-2 text-sm font-semibold text-muted hover:bg-ink/5 hover:text-ink">
            Kembali ke tengah
          </button>
          <span className="flex-1" />
          <Button variant="ghost" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="brass"
            onClick={() => {
              onSave(withFocus(value, focus));
              onClose();
            }}
          >
            Pakai fokus ini
          </Button>
        </div>
      </div>
    </div>
  );
}
