import Link from "next/link";
import type { ReactNode } from "react";
import { Countdown } from "@/components/invitation/countdown";
import { CopyButton } from "@/components/invitation/copy-button";
import { GiftQris } from "@/components/invitation/gift-qris";
import { IconCalendar, IconPin, SocialIcon } from "@/components/invitation/icons";
import { PartnerCredit } from "@/components/invitation/partner-credit";
import { Reveal } from "@/components/invitation/reveal";
import { WishForm } from "@/components/invitation/wish-form";
import { WishList } from "@/components/invitation/wish-list";
import { YoutubeVideo } from "@/components/invitation/youtube";
import type { InvitationEvent } from "@/lib/invitation/content";
import {
  bankLogo,
  eventDateText,
  formatTimeRange,
  googleCalendarUrl,
  mainEventDate,
  mediaUrl,
  parentsText,
  youtubeId,
} from "@/lib/invitation/format";
import type { PublicInvitation } from "@/lib/invitation/public";
import b from "./base.module.css";

/**
 * Bagian isi undangan satu orang (khitanan dan ulang tahun), juga pernikahan lewat isian `people`: pembuka, profil, cerita,
 * hitung mundur, acara, galeri, amplop, dan ucapan. Sampul, halaman pertama, dan penutup
 * dibuat masing-masing tema. Warna, huruf, dan bentuk diatur tema lewat variabel CSS
 * di base.module.css, atau lewat penanda [data-part] untuk perubahan khusus.
 */

export type SectionText = {
  person: string;
  stories: string;
  countdown: string;
  countdownDone: string;
  events: string;
  gallery: string;
  gifts: string;
  giftLead: string;
  rsvp: string;
  rsvpLead: string;
};

export const part = (d: Date, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("id-ID", { ...o, timeZone: "Asia/Jakarta" }).format(d);

const eventDay = (e: InvitationEvent) =>
  /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? new Date(`${e.date}T12:00:00+07:00`) : null;

/** Isi menu dan gulir otomatis, mengikuti bagian yang benar-benar ada. */
export function sectionItems({ content }: PublicInvitation, text: SectionText) {
  return [
    { id: "awal", label: "Awal" },
    { id: "profil", label: text.person },
    ...(content.stories.length ? [{ id: "cerita", label: text.stories }] : []),
    ...(content.events.length ? [{ id: "acara", label: "Acara" }] : []),
    ...(content.gallery.length ? [{ id: "galeri", label: text.gallery }] : []),
    ...(content.gifts.length || content.giftAddress ? [{ id: "kado", label: text.gifts }] : []),
    { id: "ucapan", label: "Konfirmasi" },
  ];
}

export function Sections({
  invitation,
  guestName,
  guest,
  to,
  opening,
  salam,
  title,
  role,
  text,
  ornament,
  bandArt,
  photoFrame,
  people,
  storyArt,
  giftArt,
  headArt = {},
}: {
  invitation: PublicInvitation;
  guestName: string | null;
  guest: string;
  to: string;
  opening: string;
  /** true untuk salam Islami, atau tulisan salam lain. */
  salam: boolean | string;
  /** Judul acara untuk kalender: "Khitanan Rafa". */
  title: string;
  role: "Putra" | "Putri" | "Putra/Putri";
  text: SectionText;
  /** Hiasan kecil di atas judul bagian. */
  ornament: ReactNode;
  /** Latar bagian hitung mundur. */
  bandArt?: ReactNode;
  /** Hiasan di sekeliling foto profil. */
  photoFrame?: ReactNode;
  /** Pengganti profil satu orang, mis. kedua mempelai. */
  people?: ReactNode;
  /** Gambar di atas judul cerita dan kado, menggantikan hiasan kecil. */
  storyArt?: ReactNode;
  giftArt?: ReactNode;
  /** Gambar di atas judul bagian lain. */
  headArt?: { events?: ReactNode; gallery?: ReactNode; rsvp?: ReactNode };
}) {
  const { content, slug } = invitation;
  const child = content.couple.groom;
  const main = mainEventDate(content);
  const video = youtubeId(content.youtubeUrl);
  const parents = parentsText(child, role === "Putri" ? "Putri" : "Putra");
  const address = content.giftAddress;
  const heading = (children: string, art: ReactNode = ornament) => (
    <Reveal className={`${b.heading} ${b.reveal}`}>
      {art}
      <h2>{children}</h2>
    </Reveal>
  );

  return (
    <>
      <section className={`${b.section} ${b.intro}`}>
        <Reveal className={b.reveal}>
          {salam ? <p className={b.salam}>{salam === true ? "Assalamu\u2019alaikum warahmatullahi wabarakatuh" : salam}</p> : null}
          <p className={b.to}>
            {to} {guest},
          </p>
          {opening.split(/\n\s*\n/).map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </Reveal>
      </section>

      <section id="profil" className={`${b.section} ${b.alt}`} data-part="alt">
        {people ?? (<Reveal className={`${b.person} ${b.reveal}`}>
          {child.image ? (
            <div className={b.portrait} data-part="portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaUrl(child.image)} alt={child.fullname || child.name} loading="lazy" />
              {photoFrame}
            </div>
          ) : (
            ornament
          )}
          <h2 className={b.personName}>{child.fullname || child.name}</h2>
          {parents ? (
            <p className={b.parents}>
              {child.parentPrefix ? parents.prefix : `${role} dari`}
              {parents.names ? <strong>{parents.names}</strong> : null}
            </p>
          ) : null}
          {child.social ? (
            <a className={b.social} href={child.social.url} target="_blank" rel="noreferrer">
              <SocialIcon kind={child.social.kind} /> @{child.social.handle}
            </a>
          ) : null}
        </Reveal>)}
        {content.quotes ? (
          <Reveal className={`${b.quote} ${b.reveal}`}>
            <blockquote>{content.quotes}</blockquote>
            {content.quotesSource ? <p>{content.quotesSource}</p> : null}
          </Reveal>
        ) : null}
      </section>

      {content.stories.length > 0 ? (
        <section id="cerita" className={b.section}>
          {heading(text.stories, storyArt)}
          <ol className={b.stories}>
            {content.stories.map((story, i) => (
              <Reveal as="li" key={i} className={`${b.story} ${b.reveal}`} data-part="story">
                {story.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(story.image)} alt="" loading="lazy" />
                ) : null}
                <div>
                  {story.date ? <p className={b.storyDate}>{story.date}</p> : null}
                  <h3>{story.title}</h3>
                  {story.description ? <p className={b.soft}>{story.description}</p> : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      ) : null}

      {main ? (
        <section className={`${b.section} ${b.band}`} data-part="band">
          {bandArt}
          {heading(text.countdown)}
          <Reveal className={b.reveal}>
            <Countdown target={main.toISOString()} className={b.countdown} itemClassName={b.countItem} doneText={text.countdownDone} />
          </Reveal>
        </section>
      ) : null}

      {content.events.length > 0 ? (
        <section id="acara" className={b.section}>
          {heading(text.events, headArt.events)}
          <div className={b.events}>
            {content.events.map((event, i) => (
              <EventCard key={i} event={event} title={title} />
            ))}
          </div>
        </section>
      ) : null}

      {content.gallery.length > 0 ? (
        <section id="galeri" className={`${b.section} ${b.alt}`} data-part="alt">
          {heading(text.gallery, headArt.gallery)}
          <div className={b.gallery} data-count={content.gallery.length % 2 ? "ganjil" : "genap"}>
            {content.gallery.map((src, i) => (
              <Reveal key={i} className={`${b.shot} ${b.reveal}`} data-part="shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(src)} alt={`Foto ${i + 1}`} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {video ? (
        <section className={b.section}>
          {heading("Video")}
          <YoutubeVideo id={video} title={`Video ${title}`} className={b.video} />
        </section>
      ) : null}

      {content.gifts.length > 0 || address ? (
        <section id="kado" className={b.section}>
          {heading(text.gifts, giftArt)}
          <p className={b.lead}>{text.giftLead}</p>
          <div className={b.gifts}>
            {content.gifts.map((gift, i) => {
              const logo = gift.logo ? mediaUrl(gift.logo) : bankLogo(gift.bank);
              return (
                <Reveal key={i} className={`${b.gift} ${b.reveal}`} data-part="gift">
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={b.bankLogo} src={logo} alt={gift.bank} />
                  ) : (
                    <b className={b.bankName}>{gift.bank}</b>
                  )}
                  {gift.accountNumber ? <p className={b.account}>{gift.accountNumber}</p> : null}
                  {gift.accountName ? <p>a.n. {gift.accountName}</p> : null}
                  <div className={b.actions}>
                    {gift.accountNumber ? <CopyButton value={gift.accountNumber} className={b.ghost} label="Salin nomor rekening" /> : null}
                    {gift.qris ? <GiftQris src={mediaUrl(gift.qris)} name={gift.bank} className={b.ghost} /> : null}
                  </div>
                </Reveal>
              );
            })}
            {address ? (
              <Reveal className={`${b.gift} ${b.reveal}`} data-part="gift">
                <b className={b.bankName}>Kirim kado</b>
                {address.recipient ? <p>{address.recipient}</p> : null}
                <p className={b.soft}>{address.address}</p>
                {address.phone ? <p>{address.phone}</p> : null}
                <div className={b.actions}>
                  <CopyButton
                    value={[address.recipient, address.address, address.phone].filter(Boolean).join("\n")}
                    className={b.ghost}
                    label="Salin alamat"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      <section id="ucapan" className={`${b.section} ${b.alt}`} data-part="alt">
        {heading(text.rsvp, headArt.rsvp)}
        <p className={b.lead}>{text.rsvpLead}</p>
        <div className={b.formBox}>
          <WishForm
            slug={slug}
            defaultName={guestName ?? undefined}
            cls={{
              form: b.form,
              field: b.field,
              label: b.label,
              input: b.input,
              textarea: b.input,
              choices: b.choices,
              choice: b.choice,
              error: b.error,
              button: b.button,
              notice: b.notice,
            }}
          />
        </div>
        <WishList
          slug={slug}
          cls={{ list: b.wishes, item: b.wish, name: b.wishName, message: b.wishMessage, date: b.wishDate, empty: b.lead }}
        />
      </section>
    </>
  );
}

function EventCard({ event, title }: { event: InvitationEvent; title: string }) {
  const day = eventDay(event);
  const time = formatTimeRange(event);
  const cal = googleCalendarUrl(event, title);
  return (
    <Reveal as="article" className={`${b.event} ${b.reveal}`} data-part="event">
      <h3>{event.title}</h3>
      {day ? (
        <div className={b.date}>
          <span>{part(day, { weekday: "long" })}</span>
          <b>{part(day, { day: "numeric" })}</b>
          <span>{part(day, { month: "long", year: "numeric" })}</span>
        </div>
      ) : (
        <p>{eventDateText(event)}</p>
      )}
      {time ? <p className={b.time}>{time}</p> : null}
      {event.location ? <p className={b.place}>{event.location}</p> : null}
      {event.address ? <p className={b.soft}>{event.address}</p> : null}
      {event.entertainment ? <p className={b.extra}>Hiburan: {event.entertainment}</p> : null}
      {event.dressCode ? (
        <p className={b.extra}>
          <strong>Dress code:</strong> {event.dressCode}
        </p>
      ) : null}
      <div className={b.actions}>
        {event.mapsUrl ? (
          <a className={b.button} href={event.mapsUrl} target="_blank" rel="noreferrer">
            <IconPin /> Lihat lokasi
          </a>
        ) : null}
        {cal ? (
          <a className={b.ghost} href={cal} target="_blank" rel="noreferrer">
            <IconCalendar /> Simpan ke kalender
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

/** Baris paling bawah: nama mitra dan Nauvite. `plain` menyembunyikan nama Nauvite (undangan dengan gambar milik klien). */
export function Credit({ invitation, plain }: { invitation: PublicInvitation; plain?: boolean }) {
  return (
    <div className={b.made}>
      <PartnerCredit partner={invitation.partner} />
      {plain ? null : (
        <p>
          Dibuat dengan <Link href="/">Nauvite</Link>
        </p>
      )}
    </div>
  );
}
