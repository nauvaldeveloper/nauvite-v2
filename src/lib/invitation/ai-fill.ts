"use server";

import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { requireUser } from "@/lib/auth/dal";
import { fillSchema, READ_RULES, type AiFill } from "./ai-schema";

/**
 * "Isi dari chat" lewat Claude API (opsional): admin menempel chat mentah, Claude
 * membacanya menjadi isian editor. Jalur tanpa biaya API: Project Claude + tempel JSON
 * (lihat ai-schema.ts dan docs/ISI-DARI-CHAT.md). Hasilnya hanya mengisi form di browser;
 * admin tetap memeriksa lalu menekan Simpan, jadi tidak ada yang tersimpan otomatis.
 *
 * Butuh ANTHROPIC_API_KEY di environment server (lokal: .env.local, rilis: Vercel).
 */

const MODEL = "claude-opus-5-5";
const MAX_INPUT = 12000;

export type AiFillResult = { ok: true; fill: AiFill } | { ok: false; message: string };

const SYSTEM = `Kamu membantu admin Nauvite (undangan pernikahan digital) memindahkan data dari chat WhatsApp klien ke form editor undangan.

${READ_RULES}`;

export async function readInvitationChat(text: string): Promise<AiFillResult> {
  const user = await requireUser();
  if (user.role !== "admin") return { ok: false, message: "Fitur ini khusus admin." };

  const chat = text.trim();
  if (chat.length < 20) return { ok: false, message: "Tempel dulu balasan chat dari klien." };
  if (chat.length > MAX_INPUT) return { ok: false, message: "Teksnya terlalu panjang. Tempel bagian data undangannya saja." };
  if (!process.env.ANTHROPIC_API_KEY) {
    return { ok: false, message: "Ini masih chat mentah. Tempel dulu di Project Claude \"Nauvite Isi Data\", lalu tempel blok data balasannya di sini." };
  }

  const today = new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "Asia/Jakarta" }).format(new Date());

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: betaZodOutputFormat(fillSchema) },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `Hari ini: ${today}.\n\nChat dari klien:\n<chat>\n${chat}\n</chat>`,
        },
      ],
    });

    if (response.stop_reason === "refusal") return { ok: false, message: "AI menolak membaca teks ini. Isi manual saja." };
    if (response.stop_reason === "max_tokens") return { ok: false, message: "Teksnya terlalu panjang untuk dibaca sekaligus." };
    if (!response.parsed_output) return { ok: false, message: "AI gagal membaca chatnya. Coba lagi." };
    return { ok: true, fill: response.parsed_output };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) return { ok: false, message: "Kunci AI tidak valid." };
    if (error instanceof Anthropic.RateLimitError) return { ok: false, message: "AI sedang sibuk. Coba lagi sebentar." };
    if (error instanceof Anthropic.APIError) return { ok: false, message: `AI error (${error.status}). Coba lagi.` };
    throw error;
  }
}
