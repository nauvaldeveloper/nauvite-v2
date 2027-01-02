import { CATEGORY_LABELS, TIER_LABELS, type Occasion, type TemplateManifest, type TemplateTier } from "@/templates/manifest";
import { TEMPLATES } from "@/templates/registry";

/**
 * Undangan demo untuk setiap tema di landing page. Gambar di public/landing dibuat
 * dari undangan demo ini (screenshot sampul dan isi).
 * Tema tanpa demo tampil sebagai "Segera hadir".
 *
 * Saat rilis, undangan demo ini juga harus ada di database produksi (lihat docs/DEPLOY.md).
 */
const DEMO_SLUG: Record<string, string> = {
  "sage-garden": "contoh-sage-garden",
  "dusty-rose": "contoh-dusty-rose",
  "dusty-blue": "contoh-dusty-blue",
  "melati-putih": "contoh-melati-putih",
  burgundy: "contoh-burgundy",
  "lavender-mist": "contoh-lavender-mist",
  "sundanese-elegance": "contoh-sundanese-elegance",
  "javanese-keraton": "contoh-javanese-keraton",
  "betawi-heritage": "contoh-betawi-heritage",
  "batak-ulos": "contoh-batak-ulos",
  "minang-songket": "contoh-minang-songket",
  "islami-zamrud": "contoh-islami-zamrud",
  "bali-dewata": "contoh-bali-dewata",
  "india-mahal": "contoh-india-mahal",
  "india-gulabi": "contoh-india-gulabi",
  "pasar-malam": "contoh-pasar-malam",
  "danau-angsa": "contoh-danau-angsa",
  "malam-teratai": "contoh-malam-teratai",
  "rumah-kaca": "contoh-rumah-kaca",
  "kotak-cincin": "contoh-kotak-cincin",
  "amplop-beludru": "contoh-amplop-beludru",
  "amplop-taman": "contoh-amplop-taman",
  "amplop-ukir": "contoh-amplop-ukir",
  "tudung-pengantin": "contoh-tudung-pengantin",
  "kipas-sutra": "contoh-kipas-sutra",
  "gulungan-surat": "contoh-gulungan-surat",
  "taman-kertas": "contoh-taman-kertas",
  "tirai-beludru": "contoh-tirai-beludru",
  "jendela-toskana": "contoh-jendela-toskana",
  "seribu-lentera": "contoh-seribu-lentera",
  "kupu-biru": "contoh-kupu-biru",
  "beranda-sakura": "contoh-beranda-sakura",
  "kabut-pinus": "contoh-kabut-pinus",
  "satu-garis": "contoh-satu-garis",
  "coretan-kita": "contoh-coretan-kita",
  "negeri-rajut": "contoh-negeri-rajut",
  "kaca-patri": "contoh-kaca-patri",
  "tiket-kereta": "contoh-tiket-kereta",
  "album-polaroid": "contoh-album-polaroid",
  "lengkung-boho": "contoh-lengkung-boho",
  "senja-pantai": "contoh-senja-pantai",
  "kebun-teh": "contoh-kebun-teh",
  "paspor-cinta": "contoh-paspor-cinta",
  "sampul-majalah": "contoh-sampul-majalah",
  herbarium: "contoh-herbarium",
  "piringan-hitam": "contoh-piringan-hitam",
  "koran-pagi": "contoh-koran-pagi",
  "surat-cinta": "contoh-surat-cinta",
  "solid-editorial": "dimas-laras",
  "royal-gold": "contoh-royal-gold",
  "kain-sarung": "contoh-kain-sarung",
  "tiup-lilin": "contoh-tiup-lilin",
  "teman-pesta": "contoh-teman-pesta",
};

/**
 * Tema dengan beberapa demo warna. Demo pertama memakai slug di DEMO_SLUG, sisanya
 * `<slug>-<warna>`. Nama warna diambil dari isian `palette` dan `paletteSwatches` manifest.
 */
const COLOR_DEMOS = new Set(["surat-cinta", "koran-pagi", "piringan-hitam", "herbarium", "tiket-kereta", "royal-gold", "album-polaroid", "lengkung-boho", "senja-pantai", "kebun-teh", "paspor-cinta", "sampul-majalah", "kain-sarung", "tiup-lilin", "teman-pesta", "kaca-patri", "coretan-kita", "satu-garis"]);

/** Pilihan yang menunggu gambar milik klien, jadi tidak punya demo dan hanya muncul di editor. */
const NO_DEMO = new Set(["teman-pesta/stiker"]);

/** Tema yang gambar kartunya memakai sampul (bukan isi), beserta titik potongnya. */
const CARD_COVER: Record<string, string> = { "satu-garis": "50% 30%", "coretan-kita": "50% 12%", "surat-cinta": "50% 50%", "koran-pagi": "50% 50%", "piringan-hitam": "50% 50%", herbarium: "50% 45%", "tiket-kereta": "50% 45%", "album-polaroid": "50% 40%", "paspor-cinta": "50% 45%", "kain-sarung": "50% 45%", "tiup-lilin": "50% 45%", "teman-pesta": "50% 39%", "pasar-malam": "50% 30%", "negeri-rajut": "50% 22%" };

/** Tema unggulan yang selalu tampil paling depan di katalog. */
const FEATURED = new Set(["danau-angsa", "malam-teratai", "rumah-kaca", "kotak-cincin", "tudung-pengantin", "kipas-sutra", "gulungan-surat", "taman-kertas", "tirai-beludru", "jendela-toskana", "seribu-lentera", "kupu-biru", "beranda-sakura", "kabut-pinus", "amplop-ukir", "amplop-beludru", "amplop-taman", "negeri-rajut", "pasar-malam", "kaca-patri"]);

export type CatalogDemo = {
  slug: string;
  /** Nama dan warna bulatan, untuk tema yang punya beberapa warna. */
  label: string;
  color: string;
  /** Warna aksen, untuk bulatan dua warna. */
  accent: string;
  cover: string;
  inside: string;
  card: string;
};

export type CatalogItem = {
  id: string;
  name: string;
  description: string;
  occasion: Occasion;
  category: string;
  categoryLabel: string;
  tier: TemplateTier;
  tierLabel: string;
  region?: string;
  isNew: boolean;
  withPhoto: boolean;
  swatch: { background: string; accent: string; text: string };
  /** Kosong kalau tema belum punya demo (segera hadir). */
  demos: CatalogDemo[];
  /** Bagian gambar yang tampil di kartu (object-position). */
  cardPosition: string;
};

const OCCASION_LABELS: Record<Occasion, string> = { pernikahan: "Pernikahan", khitanan: "Khitanan", "ulang-tahun": "Ulang tahun" };

/** Semua tema, termasuk khitanan dan ulang tahun. */
export function getFullCatalog(): CatalogItem[] {
  const items = TEMPLATES.map((t: TemplateManifest) => {
    const slug = DEMO_SLUG[t.id];
    const useCover = t.id in CARD_COVER;
    const makeDemo = (suffix: string, label: string, color: string, accent: string): CatalogDemo => {
      const cover = `/landing/${t.id}${suffix}-sampul.webp`;
      const inside = `/landing/${t.id}${suffix}-isi.webp`;
      return { slug: slug + suffix, label, color, accent, cover, inside, card: useCover ? cover : inside };
    };
    const palette = t.fields.find((f) => f.key === "palette");
    let demos: CatalogDemo[] = [];
    if (slug && COLOR_DEMOS.has(t.id) && palette?.type === "select") {
      demos = palette.options.filter((o) => !NO_DEMO.has(`${t.id}/${o.value}`)).map((o, i) =>
        makeDemo(
          i === 0 ? "" : `-${o.value}`,
          o.label,
          t.paletteSwatches?.[o.value]?.background ?? t.swatch.background,
          t.paletteSwatches?.[o.value]?.accent ?? t.swatch.accent,
        ),
      );
    } else if (slug) {
      demos = [makeDemo("", "", t.swatch.background, t.swatch.accent)];
    }
    return {
      id: t.id,
      name: t.name,
      description: t.description,
      occasion: t.occasion ?? "pernikahan",
      category: t.category,
      categoryLabel: t.occasion ? OCCASION_LABELS[t.occasion] : CATEGORY_LABELS[t.category],
      tier: t.tier,
      tierLabel: TIER_LABELS[t.tier],
      region: t.region,
      isNew: t.badges?.includes("baru") === true,
      withPhoto: t.withPhoto,
      swatch: t.swatch,
      demos,
      cardPosition: CARD_COVER[t.id] ?? "50% 0%",
    };
  });
  // Tema unggulan dulu, lalu adat premium, lalu tema tanpa foto (supaya ikut tampil di layar pertama HP), premium lain,
  // sisanya, dan terakhir yang segera hadir.
  const rank = (i: CatalogItem) => (FEATURED.has(i.id) ? 4 : i.tier === "premium" && i.category === "adat" ? 3 : !i.withPhoto ? 2 : 1);
  return items.sort(
    (a, b) =>
      rank(b) - rank(a) ||
      Number(b.tier === "premium") - Number(a.tier === "premium") || Number(b.demos.length > 0) - Number(a.demos.length > 0),
  );
}

/** Tema undangan pernikahan (katalog utama). */
export const getCatalog = () => getFullCatalog().filter((t) => t.occasion === "pernikahan");

/** Tema khitanan dan ulang tahun. */
export const getOtherCatalog = () => getFullCatalog().filter((t) => t.occasion !== "pernikahan");
