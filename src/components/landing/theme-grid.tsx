import Link from "next/link";
import type { CatalogItem } from "@/lib/demos";
import { demoHref } from "@/lib/landing/links";

/** Deretan kartu tema yang menuju halaman temanya. */
export function ThemeGrid({ items }: { items: CatalogItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {items.map((t) => (
        <Link key={t.id} href={`/tema/${t.id}`} className="group block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={t.demos[0].card}
            alt={`Undangan ${t.occasion.replace("-", " ")} digital tema ${t.name}`}
            loading="lazy"
            className="block aspect-[5/8] w-full rounded-2xl border border-line bg-card object-cover transition-transform duration-500 group-hover:-translate-y-1"
            style={{ objectPosition: t.cardPosition }}
          />
          <h3 className="mt-2.5 font-display text-[18px] font-medium leading-tight group-hover:underline sm:text-[20px]">{t.name}</h3>
          <p className="mt-0.5 text-[13px] font-semibold text-muted">
            {t.region ?? t.tierLabel}
            {t.demos.length > 1 ? `, ${t.demos.length} warna` : ""}
          </p>
        </Link>
      ))}
    </div>
  );
}

/** Semua pilihan warna dari satu atau beberapa tema, tiap gambar membuka demonya. */
export function ColorGrid({ items }: { items: CatalogItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {items.flatMap((t) =>
        t.demos.map((d) => (
          <a key={d.slug} href={demoHref(d.slug)} target="_blank" rel="noreferrer" className="group block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={d.cover}
              alt={`Undangan ${t.occasion.replace("-", " ")} digital tema ${t.name}, ${d.label}`}
              loading="lazy"
              className="block aspect-[540/1169] w-full rounded-2xl border border-line object-cover transition-transform duration-500 group-hover:-translate-y-1"
            />
            <p className="mt-2.5 text-[15.5px] font-semibold leading-snug group-hover:underline">{d.label}</p>
            {items.length > 1 ? <p className="mt-0.5 text-[13px] font-semibold text-muted">{t.name}</p> : null}
          </a>
        )),
      )}
    </div>
  );
}
