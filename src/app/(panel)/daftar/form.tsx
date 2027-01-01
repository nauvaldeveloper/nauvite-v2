"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { ArchLines } from "@/components/brand/arch";
import { Logo } from "@/components/brand/logo";
import { Phone } from "@/components/landing/phone";
import { Button, ButtonLink, Field, Input, Notice } from "@/components/ui";
import type { CatalogItem } from "@/lib/demos";
import { startTrial, type TrialState } from "@/lib/trial/actions";
import { ColorDots, ThemePicker, type Normals, type Prices } from "./theme-picker";

/**
 * Dua langkah: pilih tema dari gambar, lalu isi data. Tema terpilih disimpan di alamat (?tema=...),
 * jadi tombol kembali di HP membawa ke pilihan tema dan isian yang sudah diketik tidak hilang.
 */
export function TrialFlow({
  items,
  prices,
  normals,
  initial,
}: {
  items: CatalogItem[];
  prices: Prices;
  normals: Normals;
  initial: { groom: string; bride: string; date: string };
}) {
  const params = useSearchParams();
  const slug = params.get("tema");
  const item = items.find((t) => t.demos.some((d) => d.slug === slug));
  const [state, action, pending] = useActionState<TrialState, FormData>(startTrial, {});
  const [v, setV] = useState({ ...initial, whatsapp: "", password: "" });
  const [lastOccasion, setLastOccasion] = useState<CatalogItem["occasion"]>("pernikahan");

  const go = (next: string | null, replace = false) => {
    const q = new URLSearchParams(window.location.search);
    if (next) q.set("tema", next);
    else q.delete("tema");
    const url = `${window.location.pathname}${q.size ? `?${q}` : ""}`;
    if (replace) window.history.replaceState(null, "", url);
    else {
      window.history.pushState(null, "", url);
      window.scrollTo({ top: 0 });
    }
  };

  if (!item || !slug) {
    return (
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:pt-8">
        <header className="flex items-center justify-between">
          <Link href="/">
            <Logo tone="gelap" size={36} textClassName="text-[26px]" />
          </Link>
          <Link href="/masuk" className="py-2 text-[15px] font-semibold text-brass hover:underline">
            Masuk
          </Link>
        </header>
        <h1 className="mt-10 font-display text-4xl font-medium tracking-tight sm:text-5xl">Pilih tema undangannya</h1>
        <p className="mb-7 mt-3 max-w-xl text-[16px] leading-relaxed text-muted">
          Coba dulu sepuasnya, gratis. Ketuk gambar yang kalian suka, lalu isi namanya. Harga di bawah tema baru dibayar
          kalau kalian sudah cocok dan mau mengaktifkan undangannya.
        </p>
        <ThemePicker
          key={lastOccasion}
          items={items}
          prices={prices}
          normals={normals}
          initialOccasion={lastOccasion}
          onPick={(s) => {
            setLastOccasion(items.find((t) => t.demos.some((d) => d.slug === s))!.occasion);
            go(s);
          }}
        />
      </main>
    );
  }

  const color = item.demos.findIndex((d) => d.slug === slug);
  const demo = item.demos[color];
  const demoHref = `/${slug}?to=Tamu+Undangan`;
  const change = () => {
    setLastOccasion(item.occasion);
    go(null);
  };

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-ink text-[#f3eee5] lg:block">
        <ArchLines draw className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2 opacity-25" />
        <div className="relative flex h-full flex-col gap-10 p-12">
          <Link href="/">
            <Logo size={40} textClassName="text-[28px] text-[#f3eee5]" />
          </Link>
          <div className="m-auto flex items-center gap-10">
            <Phone className="w-[250px] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={demo.cover} alt={`Sampul tema ${item.name}`} />
            </Phone>
            <div className="max-w-[260px]">
              <p className="font-display text-4xl font-medium leading-[1.1]">{item.name}</p>
              <p className="mt-2 text-[15px] text-[#c9d2cc]">
                {item.demos.length > 1 ? `${demo.label}, ` : ""}
                {normals[item.tier] ? <s className="mr-1.5 opacity-70">{normals[item.tier]}</s> : null}
                {prices[item.tier]} kalau diaktifkan
              </p>
              {item.demos.length > 1 && !state.created ? (
                <ColorDots
                  item={item}
                  value={color}
                  onChange={(i) => go(item.demos[i].slug, true)}
                  className="-ml-2 mt-4"
                  ring="ring-offset-ink"
                />
              ) : null}
              <div className="mt-6 grid justify-items-start gap-3 text-[15px] font-semibold">
                <a href={demoHref} target="_blank" rel="noreferrer" className="rounded-full border border-[#f3eee5]/35 px-5 py-2.5 hover:border-[#f3eee5]/70">
                  Buka demonya
                </a>
                {state.created ? null : (
                  <button type="button" onClick={change} className="rounded-full border border-[#f3eee5]/35 px-5 py-2.5 hover:border-[#f3eee5]/70">
                    Ganti tema
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center px-5 py-8 lg:items-center lg:py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-7 block lg:hidden">
            <Logo tone="gelap" size={36} textClassName="text-[26px]" />
          </Link>

          {state.created ? (
            <Created created={state.created} />
          ) : (
            <>
              <h1 className="font-display text-4xl font-medium tracking-tight">Isi data awalnya</h1>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Setelah ini undangan kalian langsung jadi. Ubah dan lihat sepuasnya, bayarnya nanti kalau sudah mau diaktifkan.
              </p>

              {/* Tema terpilih di HP */}
              <div className="mt-6 flex gap-4 rounded-2xl border border-line bg-card p-3 lg:hidden">
                <a href={demoHref} target="_blank" rel="noreferrer" aria-label={`Buka demo ${item.name}`} className="w-[88px] shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={demo.card}
                    alt=""
                    className="block aspect-[5/8] w-full rounded-xl object-cover"
                    style={{ objectPosition: item.cardPosition }}
                  />
                </a>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="font-display text-[21px] font-medium leading-tight">{item.name}</p>
                  <p className="mt-0.5 text-[13.5px] text-muted">
                    {normals[item.tier] ? <s className="mr-1.5">{normals[item.tier]}</s> : null}
                    <strong className="font-semibold text-brass">{prices[item.tier]}</strong> kalau diaktifkan
                  </p>
                  {item.demos.length > 1 ? (
                    <ColorDots
                      item={item}
                      value={color}
                      onChange={(i) => go(item.demos[i].slug, true)}
                      className="-ml-2"
                      ring="ring-offset-card"
                    />
                  ) : null}
                  <div className="mt-auto flex gap-5 text-[14px] font-semibold text-brass">
                    <button type="button" onClick={change} className="py-1.5 hover:underline">
                      Ganti tema
                    </button>
                    <a href={demoHref} target="_blank" rel="noreferrer" className="py-1.5 hover:underline">
                      Buka demo
                    </a>
                  </div>
                </div>
              </div>

              <DataForm slug={slug} occasion={item.occasion} state={state} action={action} pending={pending} v={v} setV={setV} />
              <p className="mt-6 text-center text-[14px] text-muted">
                Sudah punya akun?{" "}
                <Link href="/masuk" className="font-semibold text-brass hover:underline">
                  Masuk
                </Link>
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function Created({ created }: { created: NonNullable<TrialState["created"]> }) {
  return (
    <div className="grid gap-5">
      <h1 className="font-display text-4xl font-medium tracking-tight">Undangannya jadi</h1>
      <Notice tone="success">Akun jadi. Undangannya gratis dicoba, tanpa batas waktu.</Notice>
      <div className="rounded-2xl border border-line bg-card p-5">
        <p className="text-[13px] font-semibold text-muted">Username untuk masuk lagi</p>
        <p className="mt-1 break-all font-display text-2xl font-medium">{created.login}</p>
        <p className="mt-2 text-[14px] text-muted">Passwordnya yang barusan kalian buat. Simpan keduanya ya.</p>
      </div>
      <ButtonLink href={`/editor/${created.id}`}>Mulai isi undangan</ButtonLink>
      <ButtonLink href="/dasbor" variant="secondary">
        Ke dasbor
      </ButtonLink>
    </div>
  );
}

type Values = { groom: string; bride: string; date: string; whatsapp: string; password: string };

function DataForm({
  slug,
  occasion,
  state,
  action,
  pending,
  v,
  setV,
}: {
  slug: string;
  occasion: CatalogItem["occasion"];
  state: TrialState;
  action: (data: FormData) => void;
  pending: boolean;
  v: Values;
  setV: (update: (x: Values) => Values) => void;
}) {
  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setV((x) => ({ ...x, [k]: value }));
  };
  const err = state.fieldErrors ?? {};
  const name = (k: "groom" | "bride", label: string) => (
    <Field label={label} htmlFor={k} error={err[k]}>
      <Input id={k} name={k} value={v[k]} onChange={set(k)} maxLength={40} placeholder="Nama panggilan" required />
    </Field>
  );

  return (
    <form action={action} className="mt-6 grid gap-4">
      {state.error || err.demo ? <Notice tone="error">{state.error ?? err.demo}</Notice> : null}
      <input type="hidden" name="demo" value={slug} />
      {occasion === "pernikahan" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {name("groom", "Mempelai pria")}
          {name("bride", "Mempelai wanita")}
        </div>
      ) : (
        name("groom", occasion === "khitanan" ? "Nama anak" : "Nama yang berulang tahun")
      )}
      <Field label="Tanggal acara" htmlFor="date" hint="Boleh dikosongkan kalau belum pasti.">
        <Input id="date" name="date" type="date" value={v.date} onChange={set("date")} />
      </Field>
      <Field label="Nomor WhatsApp" htmlFor="whatsapp" error={err.whatsapp} hint="Untuk menghubungi kalian soal undangan ini.">
        <Input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={v.whatsapp} onChange={set("whatsapp")} placeholder="0812 3456 7890" required />
      </Field>
      <Field label="Buat password" htmlFor="password" error={err.password} hint="Minimal 8 huruf atau angka.">
        <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} value={v.password} onChange={set("password")} required />
      </Field>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <Button type="submit" disabled={pending} className="mt-2 w-full">
        {pending ? "Membuat undangan..." : "Buat undangan"}
      </Button>
    </form>
  );
}
