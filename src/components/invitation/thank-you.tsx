import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import { formatLongDate, lastEventDate, mediaUrl } from "@/lib/invitation/format";
import { isBrideFirst, occasionOf, OCCASION_TEXT } from "@/lib/invitation/occasion";
import { getPublicWishes, type PublicInvitation } from "@/lib/invitation/public";
import { resolveOptions } from "@/templates/options";
import { getManifest } from "@/templates/registry";
import s from "./thank-you.module.css";
import { PartnerCredit } from "@/components/invitation/partner-credit";

// Huruf identitas Nauvite, dideklarasikan di sini dengan preload: false. Kalau memakai
// @/app/fonts, kedua font ikut dimuat duluan di SETIAP undangan (halaman ini diimpor
// oleh /[slug]), padahal hanya dipakai setelah acara selesai.
const display = Fraunces({ preload: false, subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces" });
const jakarta = Plus_Jakarta_Sans({ preload: false, subsets: ["latin"], variable: "--font-panel" });

const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });

/**
 * Halaman terima kasih: menggantikan undangan mulai sehari setelah acara terakhir.
 * Satu tampilan untuk semua tema, diwarnai dengan warna tema (swatch manifest),
 * jadi menambah tema tidak perlu mengubah apa pun di sini.
 */
export async function ThankYou({ invitation, guestName }: { invitation: PublicInvitation; guestName: string | null }) {
  const { content, slug } = invitation;
  const manifest = getManifest(invitation.templateId);
  const opts = manifest ? resolveOptions(manifest, invitation.templateOptions, invitation.id) : {};
  const palette = (opts as Record<string, unknown>).palette;
  const color = manifest?.paletteSwatches?.[String(palette)] ?? manifest?.swatch ?? {
    background: "#17261f",
    accent: "#c99c34",
    text: "#f3eee5",
  };

  const withPhoto = manifest?.withPhoto ?? true;
  const photos = withPhoto
    ? [content.thanksPhoto, content.coverImage, ...content.gallery, content.couple.groom.image].filter((p): p is string => !!p)
    : [];
  const hero = photos[0];
  // Satu foto lebar lalu pasangan dua kolom, jadi jumlahnya selalu ganjil (1, 3, 5, atau 7).
  const pool = withPhoto ? [...new Set(content.gallery.filter((g) => g !== hero))] : [];
  const gallery = pool.slice(0, Math.min(7, pool.length % 2 ? pool.length : pool.length - 1));

  const occasion = occasionOf(invitation.templateId);
  const text = OCCASION_TEXT[occasion];
  const single = occasion !== "pernikahan";
  const parents = [content.couple.groom.father, content.couple.groom.mother].filter(Boolean).join(" & ");
  const groom = content.couple.groom.name || (single ? "Nama anak" : "Mempelai Pria");
  const bride = content.couple.bride.name || "Mempelai Wanita";
  const [first, second] = !single && isBrideFirst(invitation.templateId, invitation.templateOptions) ? [bride, groom] : [groom, bride];
  const day = lastEventDate(content);
  const wishes = await getPublicWishes(slug, 50);
  const salam = (opts as Record<string, unknown>).greeting === "islami";
  const back = `/${slug}?undangan=1${guestName ? `&to=${encodeURIComponent(guestName)}` : ""}`;

  // Aksen swatch kadang dibuat untuk garis/hiasan, bukan teks: pakai warna teks kalau kurang kontras.
  const accent = contrast(color.accent, color.background) >= 3 ? color.accent : color.text;
  const vars = { "--bg": color.background, "--ac": accent, "--tx": color.text } as CSSProperties;

  return (
    <div className={`${s.page} ${display.variable} ${jakarta.variable}`} style={vars}>
      <header className={`${s.hero} ${hero ? s.withPhoto : ""}`}>
        {hero ? <img className={s.heroImg} src={mediaUrl(hero)} alt="" /> : <Arcs />}
        <div className={s.heroText}>
          <p className={s.kicker}>Terima kasih</p>
          <h1 className={s.names}>
            <span>{first}</span>
            {single ? null : (
              <>
                <span className={s.amp}>&amp;</span>
                <span>{second}</span>
              </>
            )}
          </h1>
          {day ? <p className={s.date}>{text.thanksDate} {formatLongDate(day)}</p> : null}
        </div>
      </header>

      <main className={s.main}>
        <section className={s.letter}>
          {guestName ? <p className={s.to}>Untuk {guestName},</p> : null}
          <p className={s.message}>{content.thanksMessage || text.thanksMessage}</p>
          {salam ? <p className={s.salam}>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
          <p className={s.sign}>Kami yang berbahagia,</p>
          <p className={s.signNames}>
            {single ? parents || groom : `${first} & ${second}`}
          </p>
        </section>

        {gallery.length > 0 ? (
          <section className={s.gallery} aria-label="Foto">
            {gallery.map((g, i) => (
              <img key={g} src={mediaUrl(g)} alt="" loading="lazy" className={i === 0 ? s.wide : undefined} />
            ))}
          </section>
        ) : null}

        {wishes.length > 0 ? (
          <section className={s.wishes}>
            <h2>Doa dari {wishes.length >= 50 ? "para" : wishes.length} tamu</h2>
            <p className={s.wishLead}>Semua ucapan ini kami simpan sebagai kenangan.</p>
            <ul>
              {wishes.map((w) => (
                <li key={w.id}>
                  <p className={s.wishMsg}>{w.message}</p>
                  <p className={s.wishName}>
                    {w.name} <span>{dateFmt.format(new Date(w.createdAt))}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className={s.actions}>
          <Link href={back} className={s.button}>
            Lihat undangan {text.noun}
          </Link>
        </div>
      </main>

      <footer className={s.footer}>
        <PartnerCredit partner={invitation.partner} />
        {palette === "stiker" ? null : (
          <p>
            Dibuat dengan <Link href="/">Nauvite</Link>
          </p>
        )}
      </footer>
    </div>
  );
}

/** Rasio kontras WCAG dua warna hex (#rrggbb). */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = hex.replace("#", "");
    const ch = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
    if (ch.some(Number.isNaN)) return 0.5;
    const [r, g, bl] = ch.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Lengkung bertumpuk untuk sampul tanpa foto. */
function Arcs() {
  return (
    <svg className={s.arcs} viewBox="0 0 400 400" aria-hidden="true">
      {[180, 150, 120].map((r, i) => (
        <path key={r} d={`M ${200 - r} 400 V ${400 - r * 1.1} A ${r} ${r} 0 0 1 ${200 + r} ${400 - r * 1.1} V 400`} style={{ animationDelay: `${0.2 + i * 0.25}s` }} />
      ))}
    </svg>
  );
}
