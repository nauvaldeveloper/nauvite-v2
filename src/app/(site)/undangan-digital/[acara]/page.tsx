import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/invitation/copy-button";
import { IconWhatsapp } from "@/components/invitation/icons";
import { SiteFooter } from "@/components/landing/footer";
import { breadcrumbLd, JsonLd } from "@/components/landing/json-ld";
import s from "@/components/landing/landing.module.css";
import { LandingNav } from "@/components/landing/nav";
import { Phone } from "@/components/landing/phone";
import { ColorGrid, ThemeGrid } from "@/components/landing/theme-grid";
import { getFullCatalog } from "@/lib/demos";
import { getOccasionPage, OCCASION_PAGES } from "@/lib/landing/occasion-pages";
import { getSiteSettings, priceLabels, waLink, promoInfo } from "@/lib/site";

export function generateStaticParams() {
  return OCCASION_PAGES.map((p) => ({ acara: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/undangan-digital/[acara]">): Promise<Metadata> {
  const page = getOccasionPage((await params).acara);
  if (!page) return { title: "Halaman tidak ditemukan", robots: { index: false } };
  const { title, description } = page;
  return {
    title,
    description,
    alternates: { canonical: `/undangan-digital/${page.slug}` },
    openGraph: { title, description, images: [{ url: "/brand/og.jpg", width: 1200, height: 630 }] },
  };
}

/** Untuk di tengah kalimat. Hanya huruf pertama, supaya "Nusantara" tetap berhuruf besar. */
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** Halaman per jenis acara, pintu masuk dari pencarian Google. Isinya di lib/landing/occasion-pages.ts. */
export default async function OccasionLanding({ params }: PageProps<"/undangan-digital/[acara]">) {
  const page = getOccasionPage((await params).acara);
  if (!page) notFound();

  const noun = lower(page.h1);
  const site = await getSiteSettings();
  const { prices } = priceLabels(site);
  const all = getFullCatalog().filter((t) => t.demos.length > 0 && page.match(t));
  const themes = all.slice(0, page.limit ?? all.length);
  const tiers = (["hemat", "basic", "premium"] as const).filter((t) => all.some((i) => i.tier === t));
  const tierName = { hemat: "Hemat, tanpa foto", basic: "Basic, dengan foto", premium: "Premium, ilustrasi bergerak" };
  const hero = all.flatMap((t) => t.demos.map((d) => ({ ...d, name: t.name })));
  const second = all.length > 1 ? all[1].demos[0] : hero[1];
  const waHref = waLink(site.whatsapp, `Halo ${site.businessName}, saya mau tanya soal ${noun}.`);

  return (
    <>
      <JsonLd data={breadcrumbLd([[page.h1, `/undangan-digital/${page.slug}`]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <LandingNav waHref={waHref} businessName={site.businessName} promo={promoInfo(site)} trial={`/daftar?tema=${page.trial}`} />

      <main>
        <section className={`${s.paper} overflow-hidden px-5 pb-16 pt-28 sm:pt-36`}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className="text-balance font-display text-[42px] font-medium leading-[1.05] tracking-tight sm:text-6xl">{page.h1}</h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/80">{page.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/daftar?tema=${page.trial}`} className="rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-[#f6f1e7] hover:bg-ink-2">
                  Coba gratis
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-card px-6 py-3.5 text-[15px] font-semibold hover:border-ink/40"
                >
                  <IconWhatsapp className="text-lg" /> Chat admin
                </a>
              </div>
              <p className="mt-6 text-[14px] text-muted">
                Mulai <strong className="text-ink">{prices[tiers[0]]}</strong>, bayar sekali. Tamu tanpa batas.
              </p>
            </div>
            <div className="flex items-start justify-center gap-4 sm:gap-6">
              <Phone className="w-[46%] max-w-[230px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hero[0].cover} alt={`Sampul ${noun} tema ${hero[0].name}`} />
              </Phone>
              <Phone className="mt-12 w-[46%] max-w-[230px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={second.inside} alt={`Isi ${noun}`} />
              </Phone>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 font-display text-[34px] font-medium leading-tight sm:text-[42px]">{page.themesTitle}</h2>
            {all.length < 4 ? <ColorGrid items={all} /> : <ThemeGrid items={themes} />}
            {all.length > themes.length || all.length < 4 ? (
              <Link href="/tema" className="mt-10 inline-block rounded-full border border-ink/20 bg-card px-6 py-3.5 text-[15px] font-semibold hover:border-ink/40">
                {all.length > themes.length ? `Lihat semua ${all.length} tema` : "Buka katalog lengkap"}
              </Link>
            ) : null}
          </div>
        </section>

        <section className={`${s.paper} px-5 py-16 sm:py-24`}>
          <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 sm:grid-cols-2">
            {page.points.map((p) => (
              <div key={p.title} className="border-t border-ink/20 pt-5">
                <h2 className="font-display text-[25px] font-medium leading-tight">{p.title}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl text-balance font-display text-[34px] font-medium leading-tight sm:text-[42px]">{page.samplesTitle}</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">{page.samplesNote}</p>
            <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
              {page.samples.map((x) => (
                <article key={x.title} className="rounded-3xl border border-line bg-card p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-display text-[21px] font-medium leading-tight">{x.title}</h3>
                    <CopyButton
                      value={x.text}
                      label="Salin"
                      keepSpaces
                      className="shrink-0 rounded-full border border-ink/20 px-4 py-2 text-[13.5px] font-semibold hover:border-ink/45"
                    />
                  </div>
                  <p className="whitespace-pre-line text-[15px] leading-relaxed text-ink/80">{x.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink px-5 py-16 text-[#f3eee5] sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-[34px] font-medium leading-tight sm:text-[42px]">Harga {noun}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {tiers.map((t) => (
                <li key={t} className="border-t border-white/20 pt-4">
                  <p className="font-display text-[34px] font-medium">{prices[t]}</p>
                  <p className="mt-1 text-[15.5px] text-[#c9d2cc]">{tierName[t]}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-[#c9d2cc]">
              Bayar sekali, tamu tanpa batas, dan isinya bisa diubah setelah disebar. Nama tamu, RSVP, ucapan, amplop digital, dan
              musik sudah termasuk.
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 font-display text-[34px] font-medium leading-tight sm:text-[42px]">Yang sering ditanyakan</h2>
            <dl className="grid gap-7">
              {page.faq.map((f) => (
                <div key={f.q} className="border-t border-line pt-5">
                  <dt className="text-[17px] font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-ink/75">{f.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 border-t border-line pt-6 text-[15.5px] leading-relaxed text-ink/75">
              Lihat juga:{" "}
              {OCCASION_PAGES.filter((p) => p.slug !== page.slug).map((p, i, list) => (
                <span key={p.slug}>
                  <Link href={`/undangan-digital/${p.slug}`} className="font-semibold text-brass underline">{lower(p.h1)}</Link>
                  {i < list.length - 1 ? ", " : ", dan "}
                </span>
              ))}
              <Link href="/cetak" className="font-semibold text-brass underline">undangan cetak</Link>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter businessName={site.businessName} waHref={waHref} />
    </>
  );
}
