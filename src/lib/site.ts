import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { TemplateTier } from "@/templates/manifest";

/** Data usaha yang tampil di landing page. Diatur admin di menu Pengaturan. */
export type SiteSettings = {
  businessName: string;
  whatsapp: string;
  /** Harga yang berlaku hari ini per paket, sudah memperhitungkan promo. */
  priceHemat: number;
  priceBasic: number;
  pricePremium: number;
  /** Harga normal per paket, tanpa promo. */
  normal: Record<TemplateTier, number>;
  /** Tanggal terakhir promo, "2027-01-31". null kalau tidak ada paket yang promo. */
  promoUntil: string | null;
  /** Harga mitra per paket */
  partnerHemat: number;
  partnerBasic: number;
  partnerPremium: number;
};

export const SITE_SETTINGS_TAG = "site-settings";

/** Isi app_settings.pricing. */
export type Pricing = {
  default?: number;
  premium?: number;
  partner?: number;
  partnerPremium?: number;
  hemat?: number;
  hematPromo?: number;
  basicPromo?: number;
  premiumPromo?: number;
  /** Tanggal akhir promo semua paket. Namanya dari masa promo baru ada di Hemat. */
  hematPromoUntil?: string;
  partnerHemat?: number;
};

export const HEMAT_DEFAULTS = { hemat: 50000, hematPromo: 39000, hematPromoUntil: "2027-01-31", partnerHemat: 25000 };
export const PROMO_DEFAULTS = { basic: 49000, premium: 69000 };

/** Biaya opsional kalau klien paket Hemat minta isinya diisikan admin. Basic dan Premium gratis. */
export const HEMAT_FILL_FEE = 10000;

/** Promo berlaku kalau tanggalnya belum lewat (WIB) dan harganya memang di bawah harga normal. */
function currentPrices(pricing: Pricing) {
  const normal = {
    hemat: pricing.hemat ?? HEMAT_DEFAULTS.hemat,
    basic: pricing.default ?? DEFAULTS.priceBasic,
    premium: pricing.premium ?? DEFAULTS.pricePremium,
  };
  const until = pricing.hematPromoUntil ?? HEMAT_DEFAULTS.hematPromoUntil;
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  const now = (price: number, promo: number) => (until >= today && promo > 0 && promo < price ? promo : price);
  const priceHemat = now(normal.hemat, pricing.hematPromo ?? HEMAT_DEFAULTS.hematPromo);
  const priceBasic = now(normal.basic, pricing.basicPromo ?? PROMO_DEFAULTS.basic);
  const pricePremium = now(normal.premium, pricing.premiumPromo ?? PROMO_DEFAULTS.premium);
  const active = priceHemat < normal.hemat || priceBasic < normal.basic || pricePremium < normal.premium;
  return { priceHemat, priceBasic, pricePremium, normal, promoUntil: active ? until : null };
}

const DEFAULTS = {
  businessName: "Nauvite",
  whatsapp: "",
  priceBasic: 75000,
  pricePremium: 99000,
  partnerBasic: 50000,
  partnerPremium: 75000,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours"); // akhir promo terlambat paling lama beberapa jam
  cacheTag(SITE_SETTINGS_TAG);

  const { data } = await createPublicClient().from("app_settings").select("key, value");
  const get = (k: string) => data?.find((r) => r.key === k)?.value;
  const pricing = (get("pricing") as Pricing | undefined) ?? {};
  return {
    businessName: (get("business_name") as string) || DEFAULTS.businessName,
    whatsapp: (get("owner_whatsapp") as string) || DEFAULTS.whatsapp,
    ...currentPrices(pricing),
    partnerHemat: pricing.partnerHemat ?? HEMAT_DEFAULTS.partnerHemat,
    partnerBasic: pricing.partner ?? DEFAULTS.partnerBasic,
    partnerPremium: pricing.partnerPremium ?? DEFAULTS.partnerPremium,
  };
}

/** Tulisan promo untuk pita di atas halaman dan kartu harga. null kalau sedang tidak ada promo. */
export function promoInfo(site: SiteSettings) {
  if (!site.promoUntil) return null;
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("id-ID", { ...options, timeZone: "UTC" }).format(new Date(`${site.promoUntil}T00:00:00Z`));
  return {
    name: site.promoUntil.slice(5, 7) === "01" ? "Promo awal tahun" : "Promo",
    until: format({ day: "numeric", month: "long" }),
    from: rupiah(Math.min(site.priceHemat, site.priceBasic, site.pricePremium)),
  };
}

/** Link WhatsApp ke admin dengan pesan yang sudah terisi. */
export function waLink(whatsapp: string, message: string) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}

export function rupiah(n: number) {
  return `Rp${new Intl.NumberFormat("id-ID").format(n)}`;
}

/** Harga per paket siap tampil: harga hari ini, dan harga normal untuk dicoret kalau sedang promo. */
export function priceLabels(site: SiteSettings) {
  const now = { hemat: site.priceHemat, basic: site.priceBasic, premium: site.pricePremium };
  const was = (t: TemplateTier) => (now[t] < site.normal[t] ? rupiah(site.normal[t]) : null);
  return {
    prices: { hemat: rupiah(now.hemat), basic: rupiah(now.basic), premium: rupiah(now.premium) },
    normals: { hemat: was("hemat"), basic: was("basic"), premium: was("premium") },
  };
}
