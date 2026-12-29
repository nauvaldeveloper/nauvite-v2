import type { Occasion } from "@/templates/manifest";
import { getManifest } from "@/templates/registry";
import type { InvitationContent } from "./content";
import { coupleTitle } from "./format";

/**
 * Jenis acara undangan, ditentukan oleh temanya (manifest `occasion`).
 *
 * Khitanan dan ulang tahun hanya punya satu nama. Datanya disimpan di tempat yang sama
 * dengan mempelai pria (`couple.groom`), jadi database, editor, dan pembaca data tidak
 * perlu bentuk baru. `couple.bride` dibiarkan kosong.
 */
export function occasionOf(templateId: string): Occasion {
  return getManifest(templateId)?.occasion ?? "pernikahan";
}

type Names = Pick<InvitationContent, "couple">;

type OccasionText = {
  /** Label di katalog dan panel. */
  label: string;
  /** Dipakai di kalimat: "acara {noun}". */
  noun: string;
  /** Awal judul link: "Undangan Khitanan Rafa". */
  title: string;
  /** Kalimat ajakan di preview WhatsApp dan pesan ke tamu. */
  invite: string;
  /** Pesan singkat di alat link tamu: "hadir di acara {eventOf}". */
  eventOf: (name: string) => string;
  /** Halaman terima kasih. */
  thanksDate: string;
  thanksMessage: string;
};

export const OCCASION_TEXT: Record<Occasion, OccasionText> = {
  pernikahan: {
    label: "Pernikahan",
    noun: "pernikahan",
    title: "Pernikahan",
    invite: "di hari bahagia kami",
    eventOf: () => "pernikahan kami",
    thanksDate: "Telah menikah pada",
    thanksMessage:
      "Terima kasih atas doa, kehadiran, dan ucapan yang Bapak/Ibu/Saudara/i berikan di hari pernikahan kami. Semua itu akan selalu kami ingat, dan semoga kebaikan kalian kembali berlipat ganda.",
  },
  khitanan: {
    label: "Khitanan",
    noun: "khitanan",
    title: "Khitanan",
    invite: "di acara tasyakuran khitanan putra kami",
    eventOf: () => "khitanan putra kami",
    thanksDate: "Tasyakuran khitan,",
    thanksMessage:
      "Terima kasih atas doa, kehadiran, dan ucapan yang Bapak/Ibu/Saudara/i berikan di tasyakuran khitan putra kami. Semoga Allah SWT membalas kebaikan Anda sekeluarga dengan yang lebih baik.",
  },
  "ulang-tahun": {
    label: "Ulang tahun",
    noun: "ulang tahun",
    title: "Ulang Tahun",
    invite: "di acara ulang tahun ini",
    eventOf: (name) => `ulang tahun ${name}`,
    thanksDate: "Dirayakan pada",
    thanksMessage:
      "Terima kasih sudah datang, mendoakan, dan ikut merayakan. Hari itu jadi jauh lebih seru karena ada kalian.",
  },
};

/** Nama wanita ditulis lebih dulu? Isian `nameOrder` tema (sekarang tema adat), dibaca dari kolom template_options. */
export function isBrideFirst(templateId: string, options: unknown): boolean {
  const mine = (options as Record<string, { nameOrder?: unknown } | undefined> | null)?.[templateId];
  return mine?.nameOrder === "wanita";
}

/** Nama untuk ditampilkan: "Dimas & Laras", atau satu nama saja untuk khitanan dan ulang tahun. */
export function hostTitle(templateId: string, content: InvitationContent, options?: unknown): string {
  return occasionOf(templateId) === "pernikahan" ? coupleTitle(content, isBrideFirst(templateId, options)) : content.couple.groom.name || "Nama anak";
}

/** Sama seperti hostTitle, tapi null kalau belum diisi (untuk panel). */
export function filledNames(templateId: string, content: Names): string | null {
  const g = content.couple.groom.name.trim();
  const b = content.couple.bride.name.trim();
  if (occasionOf(templateId) !== "pernikahan") return g || null;
  return g || b ? `${g || "?"} & ${b || "?"}` : null;
}
