import type { AiFill } from "./ai-schema";
import type { EditorPayload, EditorPerson } from "./editor-schema";

/**
 * Gabungkan hasil baca AI ke isian editor. Hanya yang disebut klien yang menimpa;
 * yang kosong membiarkan isian lama. Foto yang sudah diunggah tidak disentuh.
 * Mengembalikan juga daftar bagian yang terisi, untuk ringkasan ke admin.
 */
export function mergeAiFill(data: EditorPayload, fill: AiFill): { next: EditorPayload; filled: string[] } {
  const filled: string[] = [];
  const pick = <T extends string | undefined>(fresh: string, old: T) => (fresh.trim() ? fresh.trim() : old);

  const person = (old: EditorPerson, p: AiFill["couple"]["groom"], label: string): EditorPerson => {
    const any = [p.name, p.fullname, p.father, p.mother, p.parentPrefix, p.socialHandle].some((v) => v.trim());
    if (any) filled.push(label);
    return {
      ...old,
      name: pick(p.name, old.name),
      fullname: pick(p.fullname, old.fullname),
      parentPrefix: pick(p.parentPrefix, old.parentPrefix),
      father: pick(p.father, old.father),
      mother: pick(p.mother, old.mother),
      socialHandle: pick(p.socialHandle, old.socialHandle),
      socialKind: p.socialHandle.trim() ? p.socialKind : old.socialKind,
    };
  };

  const next: EditorPayload = {
    ...data,
    couple: {
      groom: person(data.couple.groom, fill.couple.groom, "mempelai pria"),
      bride: person(data.couple.bride, fill.couple.bride, "mempelai wanita"),
    },
    quotes: pick(fill.quotes, data.quotes),
    quotesSource: pick(fill.quotesSource, data.quotesSource),
    youtubeUrl: pick(fill.youtubeUrl, data.youtubeUrl),
  };

  if (fill.events.length) {
    next.events = fill.events.slice(0, 6).map((e) => ({
      title: e.title,
      date: /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : "",
      startTime: e.startTime || undefined,
      endTime: e.endTime || undefined,
      location: e.location || undefined,
      address: e.address || undefined,
      mapsUrl: e.mapsUrl || undefined,
      entertainment: e.entertainment || undefined,
      dressCode: e.dressCode || undefined,
    }));
    filled.push(`${next.events.length} acara`);
  }
  if (fill.stories.length) {
    // Foto cerita yang sudah ada tetap dipakai sesuai urutan.
    next.stories = fill.stories.slice(0, 10).map((s, i) => ({
      title: s.title,
      date: s.date || undefined,
      description: s.description || undefined,
      image: data.stories?.[i]?.image,
    }));
    filled.push(`${next.stories.length} cerita`);
  }
  if (fill.gifts.length) {
    next.gifts = fill.gifts.slice(0, 5).map((g) => ({ ...g, accountNumber: g.accountNumber.replace(/\D/g, "") }));
    filled.push(`${next.gifts.length} rekening`);
  }
  if (fill.quotes.trim()) filled.push("kutipan");
  if (fill.youtubeUrl.trim()) filled.push("video YouTube");

  return { next, filled };
}
