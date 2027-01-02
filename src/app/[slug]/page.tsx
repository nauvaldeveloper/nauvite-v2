import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { SampleBar } from "@/components/invitation/sample-bar";
import { ThankYou } from "@/components/invitation/thank-you";
import { getFullCatalog } from "@/lib/demos";
import { cleanGuestName, formatLongDate, isAfterWedding, mainEventDate, mediaUrl } from "@/lib/invitation/format";
import { stripFocus } from "@/lib/invitation/focus";
import { hostTitle, occasionOf, OCCASION_TEXT } from "@/lib/invitation/occasion";
import { getPublicInvitation } from "@/lib/invitation/public";
import { trialHref } from "@/lib/landing/links";
import { getManifest } from "@/templates/registry";
import { RenderTemplate } from "@/templates/renderers";

/**
 * Halaman undangan: /<slug>?to=Nama+Tamu
 * Tag OG (judul, deskripsi, gambar untuk preview WhatsApp) dibuat di server.
 */
export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await getPublicInvitation(slug);
  if (!invitation) return { title: "Undangan tidak ditemukan" };

  const { content } = invitation;
  const text = OCCASION_TEXT[occasionOf(invitation.templateId)];
  const title = `${invitation.trial ? "Contoh undangan" : "Undangan"} ${text.title} ${hostTitle(invitation.templateId, content, invitation.templateOptions)}`;
  const invite = `Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir ${text.invite}.`;
  const date = mainEventDate(content);
  const description = date
    ? `${formatLongDate(date)}. ${invite}`
    : invite;
  // Tema tanpa foto yang belum punya gambar: dibuat otomatis dari nama dan tanggal.
  const withPhoto = getManifest(invitation.templateId)?.withPhoto ?? true;
  const image = mediaUrl(stripFocus(content.ogImage || content.coverImage)) ?? (withPhoto ? undefined : `/og/${slug}`);

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 630 }] : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description },
  };
}

const isDemo = (slug: string) => getFullCatalog().some((t) => t.demos.some((d) => d.slug === slug));

export default function InvitationPage(props: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#1f2a24" }} />}>
      <Invitation {...props} />
    </Suspense>
  );
}

async function Invitation({ params, searchParams }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const invitation = await getPublicInvitation(slug);
  if (!invitation) notFound();

  const { to, undangan, terimakasih, coba } = await searchParams;
  const guestName = cleanGuestName(to);

  // Mulai sehari setelah acara terakhir, tamu melihat halaman terima kasih.
  // Undangan aslinya tetap bisa dibuka lewat ?undangan=1; ?terimakasih=1 untuk
  // melihat halaman ini sebelum waktunya (tombol pratinjau di editor).
  await connection();
  const auto = !invitation.trial && !invitation.content.thanksOff && isAfterWedding(invitation.content, new Date());
  if (terimakasih || (auto && !undangan)) {
    return <ThankYou invitation={invitation} guestName={guestName} />;
  }

  return (
    <>
      {invitation.trial ? <SampleBar text="Contoh, undangan ini belum terbit" href="/daftar" action="Buat juga" /> : null}
      {coba && isDemo(slug) ? <SampleBar text="Suka tema ini?" href={trialHref(slug)} action="Coba gratis" /> : null}
      <RenderTemplate invitation={invitation} guestName={guestName} />
    </>
  );
}
