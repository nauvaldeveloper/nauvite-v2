import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconWhatsapp } from "@/components/invitation/icons";
import { SiteFooter } from "@/components/landing/footer";
import { breadcrumbLd, JsonLd } from "@/components/landing/json-ld";
import s from "@/components/landing/landing.module.css";
import { LandingNav } from "@/components/landing/nav";
import { Phone } from "@/components/landing/phone";
import { ColorGrid, ThemeGrid } from "@/components/landing/theme-grid";
import { getFullCatalog, type CatalogItem } from "@/lib/demos";
import { demoHref, trialHref } from "@/lib/landing/links";
import { getSiteSettings, priceLabels, waLink, promoInfo } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";
import { getManifest } from "@/templates/registry";

const getThemes = () => getFullCatalog().filter((t) => t.demos.length > 0);

export function generateStaticParams() {
  return getThemes().map((t) => ({ id: t.id }));
}

/** "Undangan pernikahan adat Jawa", "Undangan khitanan digital", dan seterusnya. */
function kind(t: CatalogItem) {
  if (t.category === "adat") return t.region?.startsWith("India") || t.region === "Islami" ? `Undangan digital ${t.region}` : `Undangan digital adat ${t.region}`;
  return `Undangan ${t.occasion.replace("-", " ")} digital${t.withPhoto ? "" : " tanpa foto"}`;
}

export async function generateMetadata({ params }: PageProps<"/tema/[id]">): Promise<Metadata> {
  const { id } = await params;
  const t = getThemes().find((x) => x.id === id);
  if (!t) return { title: "Tema tidak ditemukan", robots: { index: false } };
  const title = `${kind(t)}, tema ${t.name} | Nauvite`;
  return {
    title,
    description: t.description,
    alternates: { canonical: `/tema/${t.id}` },
    openGraph: { title, description: t.description, images: [{ url: t.demos[0].cover, width: 540, height: 1169 }] },
  };
}

/** Halaman satu tema: gambar semua warna, apa saja yang bisa diatur, harga, dan demonya. */
export default async function ThemePage({ params }: PageProps<"/tema/[id]">) {
  const { id } = await params;
  const themes = getThemes();
  const t = themes.find((x) => x.id === id);
  if (!t) notFound();

  const site = await getSiteSettings();
  const { prices, normals } = priceLabels(site);
  const promo = promoInfo(site);
  const price = { hemat: site.priceHemat, basic: site.priceBasic, premium: site.pricePremium }[t.tier];
  const waHref = waLink(site.whatsapp, `Halo ${site.businessName}, saya mau pesan undangan tema ${t.name}.`);
  // Pengaturan khusus tema, diambil dari manifest supaya selalu sesuai isi editor.
  const settings = (getManifest(t.id)?.fields ?? []).filter((f) => f.type !== "media" && f.key !== "autoScroll" && f.key !== "palette").map((f) => f.label);
  const near = themes.filter((x) => x.id !== t.id && x.occasion === t.occasion);
  const related = [...near.filter((x) => x.category === t.category && x.tier === t.tier), ...near.filter((x) => x.category !== t.category || x.tier !== t.tier)].slice(0, 4);
  const many = t.demos.length > 1;

  return (
    <>
      <JsonLd data={breadcrumbLd([["Katalog tema", "/tema"], [t.name, `/tema/${t.id}`]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${kind(t)} tema ${t.name}`,
          description: t.description,
          image: t.demos.map((d) => SITE_URL + d.cover),
          brand: { "@type": "Brand", name: "Nauvite" },
          offers: { "@type": "Offer", price, priceCurrency: "IDR", availability: "https://schema.org/InStock", url: `${SITE_URL}/tema/${t.id}` },
        }}
      />
      <LandingNav waHref={waHref} businessName={site.businessName} promo={promo} trial={trialHref(t.demos[0].slug)} />

      <main>
        <section className={`${s.paper} px-5 pb-16 pt-32 sm:pb-20 sm:pt-40`}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Link href="/tema" className="text-[14px] font-semibold text-brass hover:underline">Katalog tema</Link>
              <h1 className="mt-3 font-display text-[42px] font-medium leading-[1.05] tracking-tight sm:text-6xl">
                {t.name}
                <span className="mt-3 block text-[22px] leading-snug tracking-normal text-ink/75 sm:text-[26px]">{kind(t)}</span>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/80">{t.description}</p>
              <p className="mt-6 font-display text-[32px] font-medium text-brass">
                {normals[t.tier] ? <s className="mr-3 text-[18px] text-muted">{normals[t.tier]}</s> : null}
                {prices[t.tier]}
              </p>
              <p className="mt-1 text-[15px] text-muted">
                Paket {t.tierLabel}, bayar sekali{normals[t.tier] && promo ? `. ${promo.name} sampai ${promo.until}` : ""}
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/80">Isi dan lihat hasilnya dulu, gratis tanpa batas waktu. Bayar kalau sudah cocok dan mau disebar ke tamu.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={trialHref(t.demos[0].slug)} className="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-[#f6f1e7] hover:bg-ink-2">
                  Coba gratis tema ini
                </Link>
                <a href={demoHref(t.demos[0].slug)} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 bg-card px-6 py-3.5 text-[15px] font-semibold hover:border-ink/40">
                  Buka demo
                </a>
                <a href={waHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-card px-6 py-3.5 text-[15px] font-semibold hover:border-ink/40">
                  <IconWhatsapp className="text-lg" /> Pesan
                </a>
              </div>
            </div>
            <div className="flex items-start justify-center gap-4 sm:gap-6">
              <Phone className="w-[46%] max-w-[240px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.demos[0].cover} alt={`Sampul ${kind(t).toLowerCase()} tema ${t.name}`} />
              </Phone>
              <Phone className="mt-12 w-[46%] max-w-[240px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.demos[0].inside} alt={`Halaman pertama undangan tema ${t.name}`} />
              </Phone>
            </div>
          </div>
        </section>

        {many ? (
          <section className="px-5 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-8 font-display text-[32px] font-medium leading-tight sm:text-[40px]">Pilihan warna</h2>
              <ColorGrid items={[t]} />
            </div>
          </section>
        ) : null}

        <section className={`${many ? s.paper : ""} px-5 py-16 sm:py-20`}>
          <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 sm:gap-14">
            <div>
              <h2 className="font-display text-[28px] font-medium leading-tight sm:text-[34px]">Sudah termasuk</h2>
              <ul className="mt-5 grid gap-3 text-[16px] text-ink/80">
                {[
                  "Nama setiap tamu di sampul",
                  "Konfirmasi kehadiran dan ucapan",
                  "Peta lokasi dan simpan ke kalender",
                  "Amplop digital, rekening atau QRIS",
                  t.withPhoto ? "Foto dan galeri" : "Tidak perlu foto sama sekali",
                  "Lagu pilihan sendiri",
                ].map((x) => (
                  <li key={x} className="border-t border-ink/15 pt-3">{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[28px] font-medium leading-tight sm:text-[34px]">Bisa diatur sendiri</h2>
              <ul className="mt-5 grid gap-3 text-[16px] text-ink/80">
                {[...(many ? [`Warna, ${t.demos.length} pilihan`] : []), ...settings, "Semua tulisan, jadwal, dan lagu"].map((x) => (
                  <li key={x} className="border-t border-ink/15 pt-3">{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 font-display text-[32px] font-medium leading-tight sm:text-[40px]">Tema lain yang mirip</h2>
            <ThemeGrid items={related.length ? related : themes.slice(0, 4)} />
          </div>
        </section>
      </main>

      <SiteFooter businessName={site.businessName} waHref={waHref} />
    </>
  );
}
