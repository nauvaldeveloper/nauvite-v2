import type { Metadata } from "next";
import { Suspense } from "react";
import { getFullCatalog } from "@/lib/demos";
import { parseSampleInput } from "@/lib/invitation/sample";
import { getSiteSettings, priceLabels } from "@/lib/site";
import { TrialFlow } from "./form";

export const metadata: Metadata = {
  title: "Coba Buat Undangan Digital Gratis | Nauvite",
  alternates: { canonical: "/daftar" },
  description: "Pilih tema, isi undangan digital kalian sendiri, dan lihat hasilnya. Gratis tanpa batas waktu, bayar kalau sudah cocok dan mau diaktifkan.",
};

export default function TrialPage({ searchParams }: PageProps<"/daftar">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Trial searchParams={searchParams} />
    </Suspense>
  );
}

async function Trial({ searchParams }: Pick<PageProps<"/daftar">, "searchParams">) {
  const [sp, site] = await Promise.all([searchParams, getSiteSettings()]);
  const input = parseSampleInput(sp);
  return (
    <TrialFlow
      items={getFullCatalog().filter((t) => t.demos.length > 0)}
      {...priceLabels(site)}
      initial={{ groom: input.groom, bride: input.bride, date: input.date ?? "" }}
    />
  );
}
