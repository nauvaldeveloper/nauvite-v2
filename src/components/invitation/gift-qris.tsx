"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import s from "./gift-qris.module.css";

/**
 * Tombol "Tampilkan QRIS" di kartu amplop digital. Gambar dibuka di jendela
 * di atas halaman (lewat portal, supaya tidak terpengaruh animasi kartu),
 * dengan tombol simpan agar tamu bisa mengunggahnya di aplikasi pembayaran.
 */
export function GiftQris({ src, name, className }: { src?: string; name?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function save() {
    if (!src) return;
    setSaving(true);
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      const ext = blob.type.split("/")[1] || "png";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `qris-${(name || "tanda-kasih").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch {
      window.open(src, "_blank", "noopener");
    }
    setSaving(false);
  }

  if (!src) return null;

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        Tampilkan QRIS
      </button>
      {open
        ? createPortal(
            <div className={s.backdrop} onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="QRIS">
              <div className={s.card} onClick={(e) => e.stopPropagation()}>
                {name ? <p className={s.name}>{name}</p> : null}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s.qr} src={src} alt={`QRIS ${name ?? ""}`.trim()} />
                <p className={s.hint}>Pindai dengan aplikasi bank atau dompet digital, atau simpan gambarnya lalu pilih dari galeri.</p>
                <div className={s.actions}>
                  <button type="button" className={s.primary} onClick={save} disabled={saving}>
                    {saving ? "Menyimpan..." : "Simpan gambar"}
                  </button>
                  <button type="button" className={s.secondary} onClick={() => setOpen(false)}>
                    Tutup
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
