"use client";

import { useState } from "react";
import { cx } from "@/components/ui";
import type { CatalogItem } from "@/lib/demos";
import type { Occasion } from "@/templates/manifest";

export type Prices = Record<CatalogItem["tier"], string>;
/** Harga normal saat promo, tampil dicoret. null kalau paketnya tidak promo. */
export type Normals = Record<CatalogItem["tier"], string | null>;

/** Pilihan acara: gambar yang mewakili dan bagian gambar yang tampil. */
const OCCASIONS: { value: Occasion; label: string; image: string; position: string }[] = [
  { value: "pernikahan", label: "Pernikahan", image: "/landing/sage-garden-isi.webp", position: "50% 42%" },
  { value: "khitanan", label: "Khitanan", image: "/landing/kain-sarung-isi.webp", position: "50% 45%" },
  { value: "ulang-tahun", label: "Ulang tahun", image: "/landing/tiup-lilin-sampul.webp", position: "50% 78%" },
];

/** Kategori tema nikah memakai bahasa sehari-hari. Setiap tema masuk tepat satu kategori. */
const CATEGORIES: { key: string; label: string; note: string; match: (t: CatalogItem) => boolean }[] = [
  { key: "adat", label: "Adat", note: "Ilustrasi dan pembuka khas daerah", match: (t) => t.withPhoto && t.category === "adat" },
  { key: "bunga", label: "Bunga", note: "Lukisan bunga yang bergerak lembut", match: (t) => t.withPhoto && t.category === "floral" },
  {
    key: "modern",
    label: "Modern",
    note: "Foto kalian jadi pusatnya, tiap tema punya konsep sendiri",
    match: (t) => t.withPhoto && t.category !== "adat" && t.category !== "floral",
  },
  { key: "tanpa-foto", label: "Tanpa foto", note: "Tetap ramai tanpa foto, harganya paling ringan", match: (t) => !t.withPhoto },
];

/** Langkah pertama: pilih acara, lalu tema dari gambarnya. */
export function ThemePicker({
  items,
  prices,
  normals,
  initialOccasion,
  onPick,
}: {
  items: CatalogItem[];
  prices: Prices;
  normals: Normals;
  initialOccasion: Occasion;
  onPick: (slug: string) => void;
}) {
  const [occasion, setOccasion] = useState<Occasion>(initialOccasion);
  const [category, setCategory] = useState("semua");
  const list = items.filter((t) => t.occasion === occasion);
  const wedding = occasion === "pernikahan";
  const groups = CATEGORIES.map((c) => ({ ...c, list: list.filter(c.match) })).filter((c) => c.list.length > 0);
  const active = groups.find((g) => g.key === category);

  return (
    <div>
      <div role="radiogroup" aria-label="Jenis acara" className="grid grid-cols-3 gap-2.5 sm:max-w-2xl sm:gap-4">
        {OCCASIONS.filter((o) => items.some((t) => t.occasion === o.value)).map((o) => {
          const on = o.value === occasion;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setOccasion(o.value);
                setCategory("semua");
              }}
              className={cx(
                "overflow-hidden rounded-2xl border bg-card text-center transition-shadow",
                on ? "border-ink ring-2 ring-ink" : "border-line hover:border-ink/35",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={o.image} alt="" className="block aspect-[5/4] w-full object-cover" style={{ objectPosition: o.position }} />
              <span className={cx("block px-1 py-2.5 text-[14px] font-semibold sm:text-[16px]", on && "bg-ink text-[#f6f1e7]")}>
                {o.label}
              </span>
            </button>
          );
        })}
      </div>

      {wedding ? (
        <div className="sticky top-0 z-20 -mx-5 mt-7 flex gap-2 overflow-x-auto bg-[#f3eee5]/95 px-5 py-3 backdrop-blur">
          {[{ key: "semua", label: "Semua", list }, ...groups].map((g) => (
            <button
              key={g.key}
              type="button"
              aria-pressed={category === g.key}
              onClick={() => setCategory(g.key)}
              className={cx(
                "flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                category === g.key ? "border-ink bg-ink text-[#f6f1e7]" : "border-line bg-card text-ink/75 hover:border-ink/30",
              )}
            >
              {g.label}
              <span className={cx("text-[12px]", category === g.key ? "text-[#f6f1e7]/70" : "text-muted")}>{g.list.length}</span>
            </button>
          ))}
        </div>
      ) : null}

      {!wedding ? (
        // Temanya masih sedikit, jadi setiap warna atau karakter tampil sebagai kartu sendiri di bawah nama temanya.
        <div className="mt-8 grid gap-10">
          {list.map((t) => (
            <section key={t.id} aria-label={`Tema ${t.name}`}>
              <h2 className="mb-3.5 font-display text-[26px] font-medium leading-tight">{t.name}</h2>
              <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
                {t.demos.map((d, i) => (
                  <ThemeCard key={d.slug} item={t} fixed={i} price={prices[t.tier]} normal={normals[t.tier]} onPick={onPick} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : active ? (
        <div className="mt-3">
          <p className="mb-5 text-[15px] text-muted">{active.note}</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
            {active.list.map((t) => (
              <ThemeCard key={t.id} item={t} price={prices[t.tier]} normal={normals[t.tier]} onPick={onPick} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-9">
          {groups.map((g) => (
            <section key={g.key} aria-label={`Tema ${g.label}`}>
              <div className="mb-3.5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-[26px] font-medium leading-tight">{g.label}</h2>
                  <p className="mt-0.5 text-[14px] text-muted">{g.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCategory(g.key);
                    window.scrollTo({ top: 0 });
                  }}
                  className="shrink-0 py-1 text-[14px] font-semibold text-brass hover:underline"
                >
                  Lihat {g.list.length} tema
                </button>
              </div>
              <div className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:gap-4">
                {g.list.map((t) => (
                  <div key={t.id} className="w-[42vw] max-w-[190px] shrink-0 snap-start">
                    <ThemeCard item={t} price={prices[t.tier]} normal={normals[t.tier]} onPick={onPick} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function ThemeCard({
  item,
  price,
  normal,
  onPick,
  fixed,
}: {
  item: CatalogItem;
  price: string;
  normal: string | null;
  onPick: (slug: string) => void;
  /** Kartu untuk satu warna saja, tanpa bulatan pilihan. */
  fixed?: number;
}) {
  const [color, setColor] = useState(fixed ?? 0);
  const demo = item.demos[color];
  return (
    <article>
      <button type="button" onClick={() => onPick(demo.slug)} className="group block w-full text-left">
        <span className="relative block overflow-hidden rounded-2xl border border-line bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={demo.card}
            alt=""
            loading="lazy"
            className="block aspect-[5/8] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            style={{ objectPosition: item.cardPosition }}
          />
        </span>
        <span className="mt-2.5 block font-display text-[17px] font-medium leading-tight">
          {fixed === undefined ? item.name : demo.label.replace(/\s*\(.*\)/, "")}
        </span>
        <span className="mt-0.5 block text-[13px] font-semibold text-brass">
          {normal ? <s className="mr-1.5 font-normal text-muted">{normal}</s> : null}
          {price}
        </span>
      </button>
      {fixed === undefined && item.demos.length > 1 ? (
        <ColorDots item={item} value={color} onChange={setColor} className="-ml-2 mt-0.5" ring="ring-offset-[#f3eee5]" />
      ) : null}
    </article>
  );
}

export function ColorDots({
  item,
  value,
  onChange,
  className,
  ring,
}: {
  item: CatalogItem;
  value: number;
  onChange: (i: number) => void;
  className?: string;
  /** Warna jarak lingkaran terpilih, disamakan dengan latarnya. */
  ring: string;
}) {
  return (
    <div className={cx("flex", className)} role="group" aria-label={`Warna ${item.name}`}>
      {item.demos.map((d, i) => (
        <button
          key={d.slug}
          type="button"
          onClick={() => onChange(i)}
          aria-label={d.label}
          aria-pressed={i === value}
          title={d.label}
          className="grid size-9 place-items-center"
        >
          <span
            className={cx("size-5 rounded-full ring-offset-2", ring, i === value ? "ring-2 ring-current" : "ring-1 ring-current/20")}
            style={{ background: `linear-gradient(135deg, ${d.color} 50%, ${d.accent} 50%)` }}
          />
        </button>
      ))}
    </div>
  );
}
