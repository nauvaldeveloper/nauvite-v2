"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui";
import { setPartnerLogo } from "@/lib/admin/actions";
import { mediaUrl } from "@/lib/invitation/format";

const SIZE = 480;

/**
 * Logo mitra di tabel admin: lingkaran kecil, klik untuk mengunggah atau mengganti.
 * Gambar dipasang utuh di dalam lingkaran (dengan pengatur ukuran, karena banyak logo
 * punya ruang kosong di pinggir), lalu dikirim sebagai WebP kecil.
 */
export function PartnerLogo({ partnerId, logo, name }: { partnerId: string; logo: string | null; name: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  // Pratinjau digambar ulang setiap perbesaran berubah.
  const preview = useMemo(() => (img ? draw(img, zoom).toDataURL("image/webp", 0.9) : null), [img, zoom]);

  function pick(file: File | undefined) {
    setError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Pilih file gambar (PNG, JPG, atau WebP)");
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      setZoom(startZoom(el));
      setImg(el);
      URL.revokeObjectURL(url);
    };
    el.onerror = () => setError("Gambar tidak bisa dibaca");
    el.src = url;
  }

  function close() {
    setImg(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  function save() {
    if (!img) return;
    draw(img, zoom).toBlob(
      (blob) => {
        if (!blob) return setError("Gagal menyiapkan logo");
        const fd = new FormData();
        fd.set("logo", new File([blob], "logo.webp", { type: "image/webp" }));
        start(async () => {
          const res = await setPartnerLogo(partnerId, fd);
          if (res.error) setError(res.error);
          else close();
        });
      },
      "image/webp",
      0.9,
    );
  }

  function remove() {
    if (!confirm(`Hapus logo ${name}? Undangan kliennya kembali hanya menampilkan nama.`)) return;
    start(async () => {
      const res = await setPartnerLogo(partnerId, new FormData());
      if (res.error) setError(res.error);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        title={logo ? "Ganti logo" : "Unggah logo"}
        className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-dashed border-ink/25 bg-white text-[11px] text-[#5b655f] transition-colors hover:border-brass"
      >
        {logo ? <img src={mediaUrl(logo)} alt="" className="size-full object-cover" /> : "Logo"}
      </button>
      {logo ? (
        <button type="button" onClick={remove} disabled={pending} className="text-[12px] text-[#5b655f] hover:text-red-700">
          Hapus
        </button>
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => pick(e.target.files?.[0])}
      />
      {error && !img ? <span className="text-[12px] text-red-700">{error}</span> : null}

      {img ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={close}>
          <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Logo {name}</h3>
            <p className="mt-1 text-sm text-[#5b655f]">
              Tampil bulat di halaman katalog dan di akhir undangan kliennya. Geser paling kiri supaya seluruh logo terlihat, ke kanan kalau pinggirnya banyak yang kosong.
            </p>
            <div className="mt-5 flex items-center justify-center gap-6 rounded-xl bg-ink py-6">
              {preview ? (
                <img src={preview} alt="Pratinjau logo" className="size-28 rounded-full border border-white/30 p-0.5" />
              ) : null}
            </div>
            <label className="mt-5 block text-sm">
              Ukuran logo
              <input
                type="range"
                min={wholeZoom(img)}
                max={3}
                step="any"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-2 w-full accent-[#96711f]"
              />
            </label>
            {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
            <div className="mt-6 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={close} disabled={pending}>
                Batal
              </Button>
              <Button type="button" onClick={save} disabled={pending}>
                {pending ? "Menyimpan..." : "Simpan logo"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Perbesaran terkecil: seluruh gambar, sampai ke sudutnya, masuk di dalam lingkaran. */
function wholeZoom(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  return (Math.max(w, h) / Math.hypot(w, h)) * 0.97;
}

/** Gambar persegi langsung memenuhi lingkaran seperti foto profil, gambar memanjang tampil utuh. */
function startZoom(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  return Math.max(w, h) / Math.min(w, h) < 1.1 ? 1 : wholeZoom(img);
}

/** Warna latar logo diambil dari sudut kiri atasnya, supaya sisa lingkaran menyatu. Transparan jadi putih. */
function backdrop(img: HTMLImageElement) {
  const dot = document.createElement("canvas");
  dot.width = dot.height = 1;
  const ctx = dot.getContext("2d")!;
  ctx.drawImage(img, 1, 1, 1, 1, 0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return a > 250 ? `rgb(${r} ${g} ${b})` : "#fff";
}

/** Gambar di tengah kanvas persegi. Perbesaran 1 berarti sisi terpanjangnya pas selebar lingkaran. */
function draw(img: HTMLImageElement, zoom: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = backdrop(img);
  ctx.fillRect(0, 0, SIZE, SIZE);
  const scale = (SIZE / Math.max(img.naturalWidth, img.naturalHeight)) * zoom;
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (SIZE - w) / 2, (SIZE - h) / 2, w, h);
  return canvas;
}
