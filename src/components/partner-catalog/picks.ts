import type { CatalogDemo, CatalogItem } from "@/lib/demos";

/** Satu pilihan: tema beserta warnanya. */
export type Choice = { item: CatalogItem; demo: CatalogDemo };
export type Names = { groom: string; bride: string };

/** Nama warna tanpa keterangan dalam kurung: "Malam (gelap keemasan)" menjadi "Malam". */
export const colorName = (demo: CatalogDemo) => demo.label.replace(/\s*\(.*\)$/, "");

/** Nama pilihan untuk ditampilkan dan dikirim, mis. "Satu Garis, Malam". */
export const choiceName = ({ item, demo }: Choice) => (demo.label ? `${item.name}, ${colorName(demo)}` : item.name);

/** Alamat contoh undangan. */
export function samplePath({ demo }: Choice, partner: string, names: Names | null, framed = false) {
  const query = new URLSearchParams({ mitra: partner });
  if (names) {
    query.set("pria", names.groom);
    query.set("wanita", names.bride);
  }
  if (framed) query.set("bingkai", "1");
  return `/coba/${demo.slug}?${query}`;
}

/** Link WhatsApp ke mitra berisi daftar pilihan. Tanpa nomor, WhatsApp meminta kontaknya dipilih sendiri. */
export function sendLink(
  choices: Choice[],
  names: Names | null,
  partner: { slug: string; name: string; whatsapp: string },
  siteUrl: string,
) {
  const who = names ? `kami ${names.groom} & ${names.bride} ` : "saya ";
  const list = choices.map(
    (c, i) => `${i + 1}. *${choiceName(c)}* (${c.item.tierLabel})\n${siteUrl}${samplePath(c, partner.slug, names)}`,
  );
  const text = `Halo ${partner.name}, ${who}sudah lihat katalog undangan digitalnya. Tema yang disukai:\n\n${list.join("\n\n")}`;
  return `https://wa.me/${partner.whatsapp}?text=${encodeURIComponent(text)}`;
}
