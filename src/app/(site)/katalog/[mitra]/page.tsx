import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Showroom } from "@/components/partner-catalog/showroom";
import { getCatalog } from "@/lib/demos";
import { mediaUrl } from "@/lib/invitation/format";
import { getPartnerCatalog } from "@/lib/partner/catalog";
import { SITE_URL } from "@/lib/site-url";

/**
 * Katalog tema pernikahan untuk klien mitra: /katalog/<alamat mitra>. Memakai nama, logo, dan WhatsApp mitra, tanpa harga dan
 * tanpa jalan ke halaman harga Nauvite, karena harga ke klien diatur mitra sendiri.
 */
export async function generateMetadata({ params }: PageProps<"/katalog/[mitra]">): Promise<Metadata> {
  const { mitra } = await params;
  const partner = await getPartnerCatalog(mitra);
  if (!partner) return { title: "Katalog tidak ditemukan", robots: { index: false } };
  const title = `Pilihan undangan digital ${partner.name}`;
  const description = "Buka contohnya, tandai tema yang disukai, lalu kirim pilihannya lewat WhatsApp.";
  return {
    title,
    description,
    robots: { index: false },
    openGraph: { title, description, images: [{ url: `/og/katalog/${partner.slug}`, width: 1200, height: 630 }] },
  };
}

export default function PartnerCatalogPage(props: PageProps<"/katalog/[mitra]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: PageProps<"/katalog/[mitra]">) {
  const { mitra } = await params;
  const partner = await getPartnerCatalog(mitra);
  if (!partner) notFound();
  const items = getCatalog().filter((t) => t.demos.length > 0);
  return <Showroom partner={{ ...partner, logo: mediaUrl(partner.logo) ?? null }} items={items} siteUrl={SITE_URL} />;
}
