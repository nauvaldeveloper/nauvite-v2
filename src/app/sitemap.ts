import type { MetadataRoute } from "next";
import { getFullCatalog } from "@/lib/demos";
import { OCCASION_PAGES } from "@/lib/landing/occasion-pages";
import { SITE_URL } from "@/lib/site-url";

/** Peta situs untuk Google. Undangan klien dan demo tidak ikut. Tema baru masuk sendiri dari katalog. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tema", ...OCCASION_PAGES.map((p) => `/undangan-digital/${p.slug}`), "/cetak", "/mitra", "/daftar"];
  return [
    ...pages.map((p) => ({ url: SITE_URL + p })),
    ...getFullCatalog()
      .filter((t) => t.demos.length > 0)
      .map((t) => ({ url: `${SITE_URL}/tema/${t.id}`, images: t.demos.map((d) => SITE_URL + d.cover) })),
  ];
}
