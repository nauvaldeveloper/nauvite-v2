"use client";

import { useEffect, useState, useTransition } from "react";
import { Button, Textarea } from "@/components/ui";
import { readInvitationChat } from "@/lib/invitation/ai-fill";
import { parseFillJson, PROJECT_INSTRUCTIONS, type AiFill } from "@/lib/invitation/ai-schema";
import { mergeAiFill } from "@/lib/invitation/ai-merge";
import type { EditorPayload } from "@/lib/invitation/editor-schema";

type Done = { filled: string[]; fill: AiFill };

/**
 * Tombol admin "Isi dari chat": tempel blok data dari Project Claude (tanpa biaya API),
 * atau chat mentah kalau kunci Claude API dipasang. Form editor terisi; tidak ada yang
 * tersimpan sampai admin menekan Simpan. Panduan: docs/ISI-DARI-CHAT.md.
 */
export function AiFillButton({ data, onApply }: { data: EditorPayload; onApply: (next: EditorPayload) => void }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [reading, startReading] = useTransition();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !reading && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, reading]);

  function apply(fill: AiFill) {
    const { next, filled } = mergeAiFill(data, fill);
    onApply(next);
    setDone({ filled, fill });
  }

  function read() {
    setError(null);
    // Blok data dari Project Claude: dibaca langsung di browser, tanpa biaya.
    const pasted = parseFillJson(text);
    if (pasted) return apply(pasted);
    if (text.trim().startsWith("{") || text.includes("```")) {
      return setError("Blok datanya tidak lengkap. Salin ulang seluruh balasan Claude, dari { sampai }.");
    }
    startReading(async () => {
      const res = await readInvitationChat(text);
      if (!res.ok) return setError(res.message);
      apply(res.fill);
    });
  }

  async function copyInstructions() {
    await navigator.clipboard.writeText(PROJECT_INSTRUCTIONS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function close() {
    setOpen(false);
    if (done) {
      setText("");
      setDone(null);
    }
  }

  const f = done?.fill;
  const extras = f
    ? [
        f.themeRequest && `Tema yang diminta: ${f.themeRequest}`,
        f.musicRequest && `Lagu yang diminta: ${f.musicRequest}`,
        f.guestNames.length > 0 && `${f.guestNames.length} nama tamu ikut dikirim. Tempel di halaman Daftar tamu.`,
      ].filter(Boolean)
    : [];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-4 rounded-2xl border border-dashed border-brass/50 bg-[#fffaf0] px-5 py-4 text-left hover:border-brass"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-gold" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 5h16v11H8l-4 3z" />
            <path d="M8 9.5h8M8 12.5h5" />
          </svg>
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">Isi dari chat klien</span>
          <span className="block text-[13px] text-muted">Tempel blok data dari Project Claude, form terisi otomatis. Foto tetap diunggah manual.</span>
        </span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => !reading && close()}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Isi dari chat klien"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[94svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-card p-5 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            {!done ? (
              <>
                <h2 className="font-display text-2xl font-medium tracking-tight">Isi dari chat klien</h2>
                <ol className="mt-2 grid list-decimal gap-1 pl-5 text-[14px] text-muted">
                  <li>Salin balasan data dari klien di WhatsApp.</li>
                  <li>Tempel di Project Claude &ldquo;Nauvite Isi Data&rdquo;, lalu salin blok data balasannya.</li>
                  <li>Tempel blok itu di bawah, lalu klik Isi form.</li>
                </ol>
                <p className="mt-2 text-[13px] text-muted">
                  Isian yang sudah ada hanya diganti kalau klien menulis datanya.{" "}
                  <button type="button" onClick={copyInstructions} className="font-semibold text-brass underline underline-offset-4 hover:text-ink">
                    {copied ? "Perintah tersalin" : "Salin perintah untuk Project Claude"}
                  </button>
                </p>
                <Textarea
                  aria-label="Blok data dari Claude"
                  rows={12}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  disabled={reading}
                  className="mt-4"
                  placeholder={'```json\n{\n  "couple": {\n    "groom": { "name": "Dimas", ...'}
                />
                {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <p className="min-w-0 flex-1 text-[13px] text-muted">{reading ? "Sedang dibaca, biasanya 10 sampai 30 detik..." : null}</p>
                  <Button variant="ghost" onClick={close} disabled={reading}>
                    Batal
                  </Button>
                  <Button variant="brass" onClick={read} disabled={reading || text.trim().length < 20}>
                    {reading ? "Membaca..." : "Isi form"}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-display text-2xl font-medium tracking-tight">Form sudah terisi</h2>
                <p className="mt-1 text-[14px] text-muted">
                  {done.filled.length ? `Terisi: ${done.filled.join(", ")}.` : "Tidak ada data yang bisa dipakai dari chat ini."} Periksa dulu, lalu tekan Simpan.
                </p>
                {done.fill.notes.length || extras.length ? (
                  <div className="mt-5 rounded-2xl bg-[#fffaf0] p-4">
                    <p className="text-[13px] font-semibold text-[#96711f]">Perlu dicek</p>
                    <ul className="mt-2 grid list-disc gap-1.5 pl-5 text-[14px]">
                      {[...extras, ...done.fill.notes].map((n) => (
                        <li key={String(n)}>{n}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-6 flex justify-end">
                  <Button variant="brass" onClick={close}>
                    Periksa form
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
