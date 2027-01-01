import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { safeWebUrl } from "@/lib/invitation/url";
import { createPublicClient } from "@/lib/supabase/public";

/** Data mitra untuk halaman katalognya, /katalog/<slug>. */
export type PartnerCatalog = {
  slug: string;
  name: string;
  url: string | null;
  logo: string | null;
  /** Angka saja, diawali 62. Kosong kalau mitra belum punya nomor. */
  whatsapp: string;
};

export const partnerCatalogTag = (slug: string) => `partner-catalog:${slug}`;

const SLUG_RE = /^[a-z0-9]([a-z0-9-]{1,48}[a-z0-9])$/;

/** null kalau tidak ada mitra dengan alamat katalog itu. */
export async function getPartnerCatalog(slug: string): Promise<PartnerCatalog | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(partnerCatalogTag(slug));

  if (!SLUG_RE.test(slug)) return null;
  const { data, error } = await createPublicClient().rpc("get_partner_catalog", { p_slug: slug });
  if (error) throw new Error(`Gagal memuat katalog mitra: ${error.message}`);
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;

  const row = data as Record<string, string | null>;
  return {
    slug: String(row.slug),
    name: String(row.name),
    url: safeWebUrl(row.url) ?? null,
    logo: row.logo ?? null,
    whatsapp: (row.whatsapp ?? "").replace(/\D/g, "").replace(/^0/, "62"),
  };
}
