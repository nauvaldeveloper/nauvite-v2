"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { Logo } from "@/components/brand/logo";
import { IconHeart, IconInstagram, IconWhatsapp } from "@/components/invitation/icons";
import type { CatalogItem } from "@/lib/demos";
import s from "./catalog.module.css";
import { choiceName, sendLink, type Choice, type Names } from "./picks";
import { Viewer } from "./viewer";

type Partner = { slug: string; name: string; url: string | null; logo: string | null; whatsapp: string };

type Group = { key: string; title: string; note: string; match: (t: CatalogItem) => boolean; rank?: (t: CatalogItem) => number };

/** Dikelompokkan menurut suasana, karena calon klien mencari tampilan, bukan nama paket. */
const GROUPS: Group[] = [
  { key: "adat", title: "Adat dan budaya", note: "Rumah adat, busana, dan sapaan dalam bahasa daerahnya.", match: (t) => t.category === "adat" },
  { key: "bunga", title: "Bunga dan taman", note: "Lukisan bunga cat air yang bergerak pelan di sekitar nama kalian.", match: (t) => t.category === "floral" && t.withPhoto },
  { key: "foto", title: "Foto dan cerita", note: "Foto prewedding jadi bintangnya, tiap tema punya cara membuka sendiri.", match: (t) => t.category !== "adat" && t.category !== "floral" && t.withPhoto, rank: (t) => photoRank(t) },
  { key: "tanpa-foto", title: "Tanpa foto", note: "Untuk kalian yang tidak ingin memajang foto.", match: (t) => !t.withPhoto },
];

/** Urutan teratas di "Foto dan cerita", pilihan pemilik. Tema lain menyusul di belakangnya. */
const PHOTO_FIRST = ["coretan-kita", "satu-garis", "danau-angsa", "malam-teratai", "rumah-kaca", "kotak-cincin", "tudung-pengantin", "kipas-sutra", "gulungan-surat", "taman-kertas", "tirai-beludru", "jendela-toskana", "seribu-lentera", "kupu-biru", "beranda-sakura", "kabut-pinus", "amplop-ukir", "amplop-beludru", "amplop-taman", "negeri-rajut", "royal-gold", "solid-editorial", "sampul-majalah", "paspor-cinta"];
const photoRank = (t: CatalogItem) => (PHOTO_FIRST.includes(t.id) ? PHOTO_FIRST.indexOf(t.id) : PHOTO_FIRST.length);

/** Tema yang dipajang besar di awal. */
const TOP = ["danau-angsa", "malam-teratai", "rumah-kaca", "kotak-cincin", "satu-garis", "negeri-rajut"];

const INCLUDED = [
  ["Nama setiap tamu", "Tertulis di sampul undangan yang mereka terima."],
  ["Konfirmasi hadir", "Jumlah tamu yang datang langsung terhitung."],
  ["Ucapan dan doa", "Terkumpul di satu halaman dan bisa dibaca kapan saja."],
  ["Peta lokasi", "Sekali ketuk, tamu diarahkan ke tempat acara."],
  ["Amplop digital", "Nomor rekening, QRIS, atau alamat untuk kirim kado."],
  ["Lagu pilihan", "Lagu kalian mengalun begitu undangan dibuka."],
];

/* ---------- Simpanan di HP calon klien, supaya pilihannya tidak hilang saat halaman ditutup ---------- */

type Saved = { picks: string[]; names: Names | null };
const EMPTY: Saved = { picks: [], names: null };
const CHANGED = "nauvite:katalog-mitra";
let cache: { raw: string | null; value: Saved } = { raw: null, value: EMPTY };

function readSaved(key: string): Saved {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return cache.value; // penyimpanan diblokir: pilihan tetap jalan selama halaman terbuka
  }
  if (raw === cache.raw) return cache.value;
  let value = EMPTY;
  try {
    const v = JSON.parse(raw ?? "null") as Partial<Saved> | null;
    value = {
      picks: Array.isArray(v?.picks) ? v.picks.filter((p) => typeof p === "string") : [],
      names: v?.names && typeof v.names.groom === "string" && typeof v.names.bride === "string" ? v.names : null,
    };
  } catch {
    // isi lama rusak, mulai dari kosong
  }
  cache = { raw, value };
  return value;
}

function writeSaved(key: string, value: Saved) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(key, raw);
    cache = { raw, value };
  } catch {
    cache = { ...cache, value };
  }
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink placeholder:text-ink/35 focus:border-brass focus:outline-none focus:ring-4 focus:ring-brass/15";

export function Showroom({ partner, items, siteUrl }: { partner: Partner; items: CatalogItem[]; siteUrl: string }) {
  const key = `katalog:${partner.slug}`;
  const saved = useSyncExternalStore(subscribe, () => readSaved(key), () => EMPTY);
  const [filter, setFilter] = useState("semua");
  const [open, setOpen] = useState<Choice | null>(null);
  const [listOpen, setListOpen] = useState(false);

  const all: Choice[] = items.flatMap((item) => item.demos.map((demo) => ({ item, demo })));
  const picks = saved.picks.map((slug) => all.find((c) => c.demo.slug === slug)).filter((c) => c !== undefined);
  const isPicked = (c: Choice) => saved.picks.includes(c.demo.slug);
  const toggle = (c: Choice) =>
    writeSaved(key, {
      ...saved,
      picks: isPicked(c) ? saved.picks.filter((p) => p !== c.demo.slug) : [...saved.picks, c.demo.slug],
    });

  const top = TOP.map((id) => items.find((t) => t.id === id)).filter((t) => t !== undefined);
  const groups = GROUPS.map((g) => ({ ...g, list: items.filter(g.match).sort((a, b) => (g.rank ? g.rank(a) - g.rank(b) : 0)).map((item): Choice => ({ item, demo: item.demos[0] })) })).filter((g) => g.list.length > 0);
  const shown = groups.filter((g) => filter === "semua" || filter === g.key);
  /** Urutan untuk tombol sebelum dan sesudah di layar contoh. */
  const order = groups.flatMap((g) => g.list);

  // Tombol Kembali di HP menutup layar contoh, bukan keluar dari katalog.
  function view(c: Choice) {
    if (!open) history.pushState({ contoh: true }, "");
    setOpen(c);
  }
  useEffect(() => {
    const close = () => setOpen(null);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  function step(c: Choice, by: number) {
    const at = order.findIndex((o) => o.item.id === c.item.id);
    setOpen(order[(at + by + order.length) % order.length]);
  }

  const send = sendLink(picks, saved.names, partner, siteUrl);

  return (
    <>
      <header className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-[#f3eee5] lg:min-h-[720px] lg:items-center">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className={s.wall}>
            {[1, 2, 3].map((n) => (
              <div key={n} className={s.lane}>
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/landing/dinding-${n}.webp`} alt="" width={300} height={2700} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/landing/dinding-${n}.webp`} alt="" width={300} height={2700} />
                </div>
              </div>
            ))}
          </div>
          <div className={s.shade} />
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-24 sm:pb-14 lg:py-20">
          <div className={`${s.enter} mx-auto max-w-md text-center lg:mx-0 lg:text-left`}>
            <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-4">
              <Medal partner={partner} />
              <p className="font-display text-[22px] font-medium leading-tight sm:text-[26px]">{partner.name}</p>
            </div>
            <h1 className="mt-5 font-display text-[42px] font-medium leading-[1.04] tracking-tight sm:text-6xl">
              Pilih undangan digital kalian
            </h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#d5dcd6] sm:text-[18px]">
              Ada {items.length} tema. Buka contohnya, tandai yang kalian suka, lalu kirim pilihannya ke kami.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#tema" className="rounded-full bg-gold px-7 py-3.5 text-[16px] font-semibold text-ink hover:brightness-105">
                Lihat temanya
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="tema" className="scroll-mt-2">
        <section className="overflow-hidden pb-4 pt-16 sm:pt-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-[34px] font-medium leading-tight tracking-tight sm:text-5xl">Mulai dari yang ini</h2>
            <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-ink/75">Tema terbaru dengan pembuka paling menarik. Ketuk gambarnya untuk membuka contoh.</p>
          </div>
          <div className={`${s.rail} mx-auto mt-7 max-w-6xl scroll-pl-5 px-5`}>
            {top.map((item) => {
              const c = { item, demo: item.demos[0] };
              return (
                <div key={item.id} className="w-[66vw] max-w-[270px]">
                  <Tile choice={c} tall picked={isPicked(c)} onOpen={() => view(c)} onPick={() => toggle(c)} />
                </div>
              );
            })}
          </div>
        </section>

        <NamesForm names={saved.names} onSave={(names) => writeSaved(key, { ...saved, names })} />

        <div className="sticky top-0 z-30 border-y border-line bg-[#f3eee5]/95 backdrop-blur">
          <div className={`${s.rail} mx-auto max-w-6xl scroll-pl-5 !gap-2 px-5 py-3`} role="group" aria-label="Saring tema">
            {[{ key: "semua", title: "Semua" }, ...groups].map((g) => (
              <button
                key={g.key}
                type="button"
                aria-pressed={filter === g.key}
                onClick={() => {
                  setFilter(g.key);
                  document.getElementById("daftar-tema")?.scrollIntoView({ block: "start" });
                }}
                className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-[14.5px] font-semibold transition-colors ${
                  filter === g.key ? "border-ink bg-ink text-[#f6f1e7]" : "border-line bg-card text-ink/75 hover:border-ink/30"
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>

        <div id="daftar-tema" className="mx-auto grid max-w-6xl scroll-mt-16 gap-16 px-5 pb-20 pt-10 sm:gap-20 sm:pb-28">
          {shown.map((g) => (
            <section key={g.key} aria-labelledby={`k-${g.key}`}>
              <h2 id={`k-${g.key}`} className="font-display text-[30px] font-medium leading-tight tracking-tight sm:text-[42px]">{g.title}</h2>
              <p className="mb-6 mt-1.5 max-w-xl text-[15.5px] leading-relaxed text-ink/75">{g.note}</p>
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
                {g.list.map((c) => (
                  <Tile key={c.demo.slug} choice={c} picked={isPicked(c)} onOpen={() => view(c)} onPick={() => toggle(c)} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="bg-[#ece5d8] px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-xl font-display text-[34px] font-medium leading-tight tracking-tight sm:text-5xl">Semua tema sudah termasuk ini</h2>
            <dl className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED.map(([t, x]) => (
                <div key={t} className="border-t border-ink/15 py-5">
                  <dt className="font-display text-[21px] font-medium">{t}</dt>
                  <dd className="mt-1 text-[15.5px] leading-relaxed text-ink/75">{x}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-36 pt-16 text-center text-[#f3eee5] sm:pt-20">
        <div className="mx-auto grid max-w-xl justify-items-center">
          <Medal partner={partner} />
          <h2 className="mt-5 font-display text-[32px] font-medium leading-tight tracking-tight sm:text-[42px]">Sudah ketemu yang cocok?</h2>
          <p className="mt-3 text-[16.5px] leading-relaxed text-[#d5dcd6]">
            Tandai temanya dengan hati, lalu tekan Kirim pilihan. {partner.name} lanjutkan dari sana.
          </p>
          {partner.url ? (
            <a href={partner.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#f3eee5]/35 px-6 py-3.5 text-[16px] font-semibold hover:border-[#f3eee5]/70">
              {/instagram\.com/i.test(partner.url) ? <><IconInstagram className="text-[19px]" /> Instagram {partner.name}</> : "Buka website"}
            </a>
          ) : null}
          <p className="mt-14 flex items-center gap-2 text-[14px] text-[#c9d2cc]">
            Undangan dibuat bersama <Logo size={22} textClassName="!text-[18px] text-[#f3eee5]" />
          </p>
        </div>
      </footer>

      {picks.length > 0 && !open ? (
        <div className={`${s.tray} fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))]`}>
          <div className="mx-auto max-w-xl rounded-[26px] bg-ink p-2.5 text-[#f3eee5] shadow-[0_-10px_50px_-12px_rgb(0_0_0/0.55)] ring-1 ring-white/10">
            {listOpen ? (
              <ul className="mb-2 max-h-[46svh] overflow-y-auto px-1.5">
                {picks.map((c) => (
                  <li key={c.demo.slug} className="flex items-center gap-3 border-b border-white/10 py-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.demo.card} alt="" className="h-14 w-11 rounded-lg object-cover" style={{ objectPosition: c.item.cardPosition }} />
                    <button type="button" onClick={() => view(c)} className="min-w-0 flex-1 py-1 text-left text-[15.5px] font-semibold hover:underline">
                      {choiceName(c)}
                    </button>
                    <button type="button" onClick={() => toggle(c)} className="rounded-full px-3 py-2.5 text-[14px] font-semibold text-[#c9d2cc] hover:text-white">
                      Hapus
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex items-center gap-2">
              <button type="button" aria-expanded={listOpen} onClick={() => setListOpen((v) => !v)} className="flex min-w-0 flex-1 items-center gap-3 rounded-full py-1 pl-1.5 text-left">
                <span className="flex flex-none -space-x-5">
                  {picks.slice(-3).map((c) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={c.demo.slug} src={c.demo.card} alt="" className="h-11 w-9 rounded-lg object-cover ring-2 ring-ink" style={{ objectPosition: c.item.cardPosition }} />
                  ))}
                </span>
                <span className="text-[15px] font-semibold leading-tight">
                  {picks.length} tema
                  <span className="block text-[13px] font-medium text-[#c9d2cc]">{listOpen ? "Tutup daftar" : "Lihat daftar"}</span>
                </span>
              </button>
              <a href={send} target="_blank" rel="noreferrer" className="inline-flex flex-none items-center gap-2 rounded-full bg-gold px-5 py-3.5 text-[15.5px] font-semibold text-ink hover:brightness-105">
                <IconWhatsapp className="text-[19px]" /> Kirim pilihan
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {open ? (
        <Viewer
          choice={open}
          names={saved.names}
          partner={partner}
          picked={isPicked(open)}
          onPick={() => toggle(open)}
          onColor={(demo) => setOpen({ item: open.item, demo })}
          onStep={(by) => step(open, by)}
          onClose={() => history.back()}
        />
      ) : null}
    </>
  );
}

/** Logo mitra di dalam garis lengkung Nauvite. Tanpa logo, huruf depan namanya yang tampil. */
function Medal({ partner }: { partner: Partner }) {
  return (
    <div className={s.medal}>
      <svg viewBox="0 0 108 108" fill="none" aria-hidden="true">
        <path d="M24 98A53 53 0 1 1 84 98" stroke="var(--color-gold)" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      {partner.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={partner.logo} alt={`Logo ${partner.name}`} />
      ) : (
        <span className="font-display text-[62px] font-medium text-ink" aria-hidden="true">{partner.name.charAt(0).toUpperCase()}</span>
      )}
    </div>
  );
}

function Tile({ choice, picked, tall, onOpen, onPick }: { choice: Choice; picked: boolean; tall?: boolean; onOpen: () => void; onPick: () => void }) {
  const { item, demo } = choice;
  const note = item.demos.length > 1 ? `${item.demos.length} pilihan warna` : item.category === "adat" ? item.region : null;
  return (
    <article className={`${s.tile} relative`}>
      <button type="button" onClick={onOpen} className="group block w-full text-left" aria-label={`Buka contoh ${choiceName(choice)}`}>
        <span className="block overflow-hidden rounded-[20px] border border-line bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tall ? demo.cover : demo.card}
            alt=""
            loading="lazy"
            className={`block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${tall ? "aspect-[540/1040]" : "aspect-[5/8]"}`}
            style={{ objectPosition: tall ? "50% 50%" : item.cardPosition }}
          />
        </span>
        <span className="block min-h-[54px] pr-12 pt-3">
          <span className="block font-display text-[18px] font-medium leading-tight sm:text-[20px]">{item.name}</span>
          {note ? <span className="mt-0.5 block text-[13.5px] font-medium text-muted">{note}</span> : null}
        </span>
      </button>
      <button
        type="button"
        onClick={onPick}
        aria-pressed={picked}
        aria-label={`${picked ? "Batal pilih" : "Pilih"} ${choiceName(choice)}`}
        className={`${s.heart} absolute right-0 grid size-11 place-items-center rounded-full text-[22px] transition-colors ${tall ? s.heartTall : s.heartTile} ${
          picked ? "bg-[#a63d3f] text-white" : "border border-ink/20 bg-card text-ink hover:border-[#a63d3f] hover:text-[#a63d3f]"
        }`}
      >
        <IconHeart />
      </button>
    </article>
  );
}

/** Nama pasangan, dipakai di semua contoh yang dibuka setelahnya. */
function NamesForm({ names, onSave }: { names: Names | null; onSave: (n: Names | null) => void }) {
  const [editing, setEditing] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const [groom, bride] = ["pria", "wanita"].map((k) => String(form.get(k) ?? "").replace(/\s+/g, " ").trim());
    if (!groom || !bride) return;
    onSave({ groom, bride });
    setEditing(false);
  }

  return (
    <section className="px-5 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-[28px] border border-line bg-card px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        {names && !editing ? (
          <>
            <p className="font-display text-[28px] font-medium leading-tight tracking-tight sm:text-4xl">
              Contohnya sekarang memakai nama {names.groom} & {names.bride}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[15.5px]">
              <p className="basis-full leading-relaxed text-ink/75">Buka tema mana saja, nama kalian sudah ada di sana. Foto, alamat, dan ceritanya masih contoh.</p>
              <button type="button" onClick={() => setEditing(true)} className="rounded-full border border-ink/25 px-5 py-2.5 font-semibold hover:border-ink/50">Ganti nama</button>
              <button type="button" onClick={() => onSave(null)} className="py-2.5 font-semibold text-brass hover:underline">Pakai nama contoh</button>
            </div>
          </>
        ) : (
          <>
            <div>
              <h2 className="font-display text-[28px] font-medium leading-tight tracking-tight sm:text-4xl">Lihat dengan nama kalian sendiri</h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink/75">Tulis nama panggilan, semua contoh di halaman ini langsung memakainya.</p>
            </div>
            <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-[14px] font-semibold">
                Mempelai pria
                <input name="pria" className={field} maxLength={40} required defaultValue={names?.groom} placeholder="Nama panggilan" autoComplete="off" />
              </label>
              <label className="grid gap-1.5 text-[14px] font-semibold">
                Mempelai wanita
                <input name="wanita" className={field} maxLength={40} required defaultValue={names?.bride} placeholder="Nama panggilan" autoComplete="off" />
              </label>
              <button type="submit" className="rounded-full bg-ink px-6 py-3.5 text-[15.5px] font-semibold text-[#f6f1e7] hover:bg-ink-2 sm:col-span-2">
                Pakai nama ini
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
