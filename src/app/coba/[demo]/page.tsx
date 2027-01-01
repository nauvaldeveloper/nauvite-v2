import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SampleBar } from "@/components/invitation/sample-bar";
import { getFullCatalog } from "@/lib/demos";
import { cleanGuestName } from "@/lib/invitation/format";
import { getPublicInvitation } from "@/lib/invitation/public";
import { parseSampleInput, personalizeDemo, SAMPLE_SLUG } from "@/lib/invitation/sample";
import { getPartnerCatalog } from "@/lib/partner/catalog";
import { RenderTemplate } from "@/templates/renderers";

/**
 * Contoh undangan dengan nama calon klien: /coba/<slug demo>?pria=..&wanita=..&tgl=..
 * Isinya demo tema, tidak ada yang disimpan. `mitra` berisi alamat katalog mitra: contohnya memakai nama mitra itu,
 * dan jalan ke halaman Nauvite (yang memuat harga) ditutup.
 */
export async function generateMetadata({ searchParams }: PageProps<"/coba/[demo]">): Promise<Metadata> {
  const sp = await searchParams;
  const { groom, bride } = parseSampleInput(sp);
  const title = groom ? `Contoh undangan ${bride ? `${groom} & ${bride}` : groom}` : "Contoh undangan";
  const partner = typeof sp.mitra === "string" ? await getPartnerCatalog(sp.mitra) : null;
  const description = partner
    ? `Contoh undangan digital dari ${partner.name}.`
    : "Contoh undangan digital dari Nauvite. Ketik nama kalian dan lihat hasilnya.";
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images: [{ url: partner ? `/og/katalog/${partner.slug}` : "/brand/og.jpg", width: 1200, height: 630 }] },
  };
}

export default function SamplePage(props: PageProps<"/coba/[demo]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#17261f" }} />}>
      <Sample {...props} />
    </Suspense>
  );
}

async function Sample({ params, searchParams }: PageProps<"/coba/[demo]">) {
  const { demo: slug } = await params;
  const sp = await searchParams;
  if (!getFullCatalog().some((t) => t.demos.some((d) => d.slug === slug))) notFound();
  const demo = await getPublicInvitation(slug);
  if (!demo) notFound();

  const input = parseSampleInput(sp);
  const partner = typeof sp.mitra === "string" ? await getPartnerCatalog(sp.mitra) : null;
  if (partner) {
    // Tanpa nama, demonya tampil apa adanya. Slug diganti supaya ucapan dari contoh tidak masuk ke demo.
    const sample = input.groom ? personalizeDemo(demo, input) : { ...demo, slug: SAMPLE_SLUG };
    return (
      <>
        {sp.bingkai ? null : <SampleBar text={`Contoh dari ${partner.name}`} href={`/katalog/${partner.slug}`} action="Tema lain" />}
        <style>{`a[href="/"]{pointer-events:none;text-decoration:none}`}</style>
        <RenderTemplate
          invitation={{ ...sample, partner: { name: partner.name, url: partner.url, logo: partner.logo } }}
          guestName={cleanGuestName(sp.to) ?? "Tamu Undangan"}
        />
      </>
    );
  }
  const query = new URLSearchParams({ tema: slug });
  if (input.groom) query.set("pria", input.groom);
  if (input.bride) query.set("wanita", input.bride);
  if (input.date) query.set("tgl", input.date);

  return (
    <>
      {sp.bingkai ? null : <SampleBar text="Ini contoh, belum terbit" href={`/daftar?${query}`} action="Isi undangan ini" />}
      <RenderTemplate invitation={personalizeDemo(demo, input)} guestName={cleanGuestName(sp.to) ?? "Tamu Undangan"} />
    </>
  );
}
