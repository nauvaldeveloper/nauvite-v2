import { Lora, Nunito_Sans } from "next/font/google";
import Link from "next/link";
import { OpeningProvider } from "@/components/invitation/opening";
import { Countdown } from "@/components/invitation/countdown";
import { CopyButton } from "@/components/invitation/copy-button";
import { GiftQris } from "@/components/invitation/gift-qris";
import { GuideDock } from "@/components/invitation/guide-dock";
import { IconCalendar, IconPin, SocialIcon } from "@/components/invitation/icons";
import { Reveal } from "@/components/invitation/reveal";
import { WishForm } from "@/components/invitation/wish-form";
import { WishList } from "@/components/invitation/wish-list";
import { YoutubeVideo } from "@/components/invitation/youtube";
import { PartnerCredit } from "@/components/invitation/partner-credit";
import type { InvitationEvent, InvitationPerson } from "@/lib/invitation/content";
import {
  bankLogo,
  coupleTitle,
  formatTimeRange,
  googleCalendarUrl,
  mainEventDate,
  mediaUrl,
  parentsText,
  youtubeId,
} from "@/lib/invitation/format";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import { Cover, HeroStage, Hills, Mist, Pucuk } from "./parts";
import s from "./template.module.css";

/** Tema Kebun Teh: bukit teh berbaris, kabut pagi, jendela pondok, dan tiket masuk kebun. */

const serif = Lora({ preload: false, subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--kt-serif" });
const sans = Nunito_Sans({ preload: false, subsets: ["latin"], weight: ["400", "600", "700"], variable: "--kt-sans" });

const PALETTE: Record<string, string> = { pagi: s.pagi, senja: s.senja, kabut: s.kabut };

const part = (d: Date, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("id-ID", { ...o, timeZone: "Asia/Jakarta" }).format(d);

/** Tanggal acara sebagai Date (jam 12 WIB supaya tidak bergeser hari), kalau formatnya YYYY-MM-DD. */
function eventDay(event: InvitationEvent) {
  return /^\d{4}-\d{2}-\d{2}$/.test(event.date) ? new Date(`${event.date}T12:00:00+07:00`) : null;
}

export default function KebunTeh({ invitation, guestName }: TemplateProps) {
  const { content, slug } = invitation;
  const { groom, bride } = content.couple;
  const o = resolveOptions(manifest, invitation.templateOptions, invitation.id);
  const title = coupleTitle(content);
  const main = mainEventDate(content);
  const longDate = main ? part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : content.weddingDate;
  const groomName = groom.name || "Mempelai Pria";
  const brideName = bride.name || "Mempelai Wanita";
  const cover = mediaUrl(content.coverImage);
  // Halaman pertama memakai foto lain dari galeri supaya tidak mengulang foto sampul.
  const heroPhoto = content.gallery.map((g) => mediaUrl(g)).find((g) => g && g !== cover) ?? cover;
  const video = youtubeId(content.youtubeUrl);
  const guest = guestName ?? "Bapak/Ibu/Saudara/i";
  const yth = o.salutation === "yth";
  const gAddr = content.giftAddress;

  const items = [
    { id: "awal", label: "Awal" },
    { id: "mempelai", label: "Mempelai" },
    ...(content.stories.length ? [{ id: "cerita", label: "Cerita kami" }] : []),
    ...(content.events.length ? [{ id: "acara", label: "Acara" }] : []),
    ...(content.gallery.length ? [{ id: "galeri", label: "Galeri" }] : []),
    ...(content.gifts.length || gAddr ? [{ id: "kado", label: "Tanda kasih" }] : []),
    { id: "ucapan", label: "Konfirmasi" },
  ];

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${PALETTE[o.palette] ?? s.pagi} ${serif.variable} ${sans.variable}`} data-mist={o.mist}>
        <Cover to={yth ? "Kepada Yth." : "Untuk"} guest={guest} photo={cover}>
          <p className={s.coverKicker}>Undangan pernikahan</p>
          <h1 className={s.coverNames}>
            <span>{groomName}</span>
            <i>&amp;</i>
            <span>{brideName}</span>
          </h1>
          {longDate ? <p className={s.coverDate}>{longDate}</p> : null}
        </Cover>

        <main className={s.main}>
          <HeroStage id="awal" className={s.hero}>
            <div className={s.heroScene}>
              {heroPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.heroPhoto} src={heroPhoto} alt={title} />
              ) : (
                <div className={s.heroPhoto} />
              )}
              <span className={s.heroLight} aria-hidden="true" />
              <Hills id="kt-hero" className={s.heroHills} />
              <span className={s.heroFog} aria-hidden="true" />
            </div>
            <div className={s.heroText}>
              <p className={`${s.kicker} ${s.step1}`}>Kami akan menikah</p>
              <h2 className={`${s.heroNames} ${s.step2}`}>
                <span>{groomName}</span>
                <i>&amp;</i>
                <span>{brideName}</span>
              </h2>
              {main ? (
                <div className={`${s.dateRow} ${s.step3}`}>
                  <span>{part(main, { weekday: "long" })}</span>
                  <b>{part(main, { day: "numeric" })}</b>
                  <span>{part(main, { month: "long", year: "numeric" })}</span>
                </div>
              ) : longDate ? (
                <p className={`${s.heroDate} ${s.step3}`}>{longDate}</p>
              ) : null}
            </div>
          </HeroStage>

          <section className={`${s.section} ${s.intro}`}>
            <Reveal className={s.reveal}>
              <Pucuk />
              {o.greeting === "islami" ? <p className={s.salam}>Assalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
              <p className={s.to}>
                {yth ? "Yth." : "Untuk"} {guest},
              </p>
              {o.opening.split(/\n\s*\n/).map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </Reveal>
          </section>

          {content.quotes ? (
            <section className={`${s.section} ${s.quote}`}>
              <Reveal className={s.reveal}>
                <blockquote>{content.quotes}</blockquote>
                {content.quotesSource ? <p>{content.quotesSource}</p> : null}
              </Reveal>
            </section>
          ) : null}

          <section id="mempelai" className={`${s.section} ${s.alt}`}>
            <Heading>Mempelai</Heading>
            <div className={s.couple}>
              <Person person={groom} role="Putra" />
              <p className={s.amp} aria-hidden="true">
                &amp;
              </p>
              <Person person={bride} role="Putri" />
            </div>
          </section>

          {content.stories.length > 0 ? (
            <section id="cerita" className={s.section}>
              <Heading>Cerita kami</Heading>
              <ol className={s.stories}>
                {content.stories.map((story, i) => (
                  <Reveal as="li" key={i} className={`${s.story} ${s.reveal}`}>
                    <span className={s.storyMark} aria-hidden="true" />
                    {story.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className={s.storyPhoto} src={mediaUrl(story.image)} alt="" loading="lazy" />
                    ) : null}
                    {story.date ? <p className={s.kicker}>{story.date}</p> : null}
                    <h3>{story.title}</h3>
                    {story.description ? <p className={s.storyBody}>{story.description}</p> : null}
                  </Reveal>
                ))}
              </ol>
            </section>
          ) : null}

          {main ? (
            <section className={`${s.section} ${s.band}`}>
              <Hills id="kt-band" className={s.bandHills} tone="deep" fit="none" />
              <Heading>Menuju hari bahagia</Heading>
              <Reveal className={s.reveal}>
                <Countdown
                  target={main.toISOString()}
                  className={s.countdown}
                  itemClassName={s.countItem}
                  doneText="Hari bahagia kami sudah tiba. Terima kasih atas doanya."
                />
              </Reveal>
            </section>
          ) : null}

          {content.events.length > 0 ? (
            <section id="acara" className={s.section}>
              <Heading>Waktu dan tempat</Heading>
              <div className={s.events}>
                {content.events.map((event, i) => (
                  <EventTicket key={i} event={event} title={title} />
                ))}
              </div>
            </section>
          ) : null}

          {content.gallery.length > 0 ? (
            <section id="galeri" className={`${s.section} ${s.alt}`}>
              <Heading>Galeri</Heading>
              <div className={s.gallery}>
                {content.gallery.map((src, i) => (
                  <Reveal key={i} className={`${s.shot} ${s.reveal}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaUrl(src)} alt={`Foto ${i + 1}`} loading="lazy" />
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}

          {video ? (
            <section className={s.section}>
              <Heading>Video</Heading>
              <YoutubeVideo id={video} title={`Video ${title}`} className={s.video} />
            </section>
          ) : null}

          {content.gifts.length > 0 || gAddr ? (
            <section id="kado" className={s.section}>
              <Heading>Tanda kasih</Heading>
              <p className={s.lead}>
                Doa restu Anda adalah hadiah terindah. Bagi yang ingin memberikan tanda kasih, dapat melalui:
              </p>
              <div className={s.gifts}>
                {content.gifts.map((gift, i) => {
                  const logo = gift.logo ? mediaUrl(gift.logo) : bankLogo(gift.bank);
                  return (
                    <Reveal key={i} className={`${s.gift} ${s.reveal}`}>
                      {logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className={s.bankLogo} src={logo} alt={gift.bank} />
                      ) : (
                        <b className={s.bankName}>{gift.bank}</b>
                      )}
                      {gift.accountNumber ? <p className={s.account}>{gift.accountNumber}</p> : null}
                      {gift.accountName ? <p>a.n. {gift.accountName}</p> : null}
                      {gift.accountNumber ? <CopyButton value={gift.accountNumber} className={s.ghost} label="Salin nomor rekening" /> : null}
                      {gift.qris ? <GiftQris src={mediaUrl(gift.qris)} name={gift.bank} className={s.ghost} /> : null}
                    </Reveal>
                  );
                })}
                {gAddr ? (
                  <Reveal className={`${s.gift} ${s.parcel} ${s.reveal}`}>
                    <p className={s.giftLabel}>Kirim hadiah</p>
                    {gAddr.recipient ? <p className={s.recipient}>{gAddr.recipient}</p> : null}
                    <p className={s.address}>{gAddr.address}</p>
                    {gAddr.phone ? <p>{gAddr.phone}</p> : null}
                    <CopyButton
                      value={[gAddr.recipient, gAddr.address, gAddr.phone].filter(Boolean).join("\n")}
                      className={s.ghost}
                      label="Salin alamat"
                    />
                  </Reveal>
                ) : null}
              </div>
            </section>
          ) : null}

          <section id="ucapan" className={`${s.section} ${s.alt}`}>
            <Heading>Konfirmasi kehadiran</Heading>
            <p className={s.lead}>Kabari kami apakah Anda bisa hadir, dan titipkan doa terbaik untuk kami.</p>
            <div className={s.formBox}>
              <WishForm
                slug={slug}
                defaultName={guestName ?? undefined}
                cls={{
                  form: s.form,
                  field: s.field,
                  label: s.label,
                  input: s.input,
                  textarea: s.input,
                  choices: s.choices,
                  choice: s.choice,
                  error: s.error,
                  button: s.button,
                  notice: s.notice,
                }}
              />
            </div>
            <WishList
              slug={slug}
              cls={{ list: s.wishes, item: s.wish, name: s.wishName, message: s.wishMessage, date: s.wishDate, empty: s.lead }}
            />
          </section>

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <Hills id="kt-footer" className={s.footerHills} />
              <Mist className={s.footerMist} />
              <div className={s.footerText}>
                <Pucuk />
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {o.greeting === "islami" ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
                <p className={s.footerNames}>
                  <span>{groomName}</span> <i>&amp;</i> <span>{brideName}</span>
                </p>
              </div>
            </div>
            <div className={s.made}>
              <PartnerCredit partner={invitation.partner} />
              <p>
                Dibuat dengan <Link href="/">Nauvite</Link>
              </p>
            </div>
          </footer>
        </main>

        <GuideDock items={items} autoStart={o.autoScroll} startDelay={4000} />
      </div>
    </OpeningProvider>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <Reveal className={`${s.heading} ${s.reveal}`}>
      <Pucuk />
      <h2>{children}</h2>
    </Reveal>
  );
}

function Person({ person, role }: { person: InvitationPerson; role: "Putra" | "Putri" }) {
  const parents = parentsText(person, role);
  const name = person.fullname || person.name || role;
  return (
    <Reveal className={`${s.person} ${s.reveal}`}>
      <div className={s.portrait}>
        {person.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={mediaUrl(person.image)} alt={name} loading="lazy" />
        ) : null}
      </div>
      <h3 className={s.personName}>{name}</h3>
      {parents ? (
        <p className={s.parents}>
          {parents.prefix} {parents.names}
        </p>
      ) : null}
      {person.social ? (
        <a className={s.social} href={person.social.url} target="_blank" rel="noreferrer">
          <SocialIcon kind={person.social.kind} /> @{person.social.handle}
        </a>
      ) : null}
    </Reveal>
  );
}

/** Kartu acara bergaya tiket masuk kebun: sobekan tanggal di kiri, keterangan di kanan. */
function EventTicket({ event, title }: { event: InvitationEvent; title: string }) {
  const day = eventDay(event);
  const time = formatTimeRange(event);
  const cal = googleCalendarUrl(event, title);
  return (
    <Reveal as="article" className={`${s.ticket} ${s.reveal}`}>
      <div className={s.stub}>
        {day ? (
          <>
            <span>{part(day, { weekday: "long" })}</span>
            <b>{part(day, { day: "numeric" })}</b>
            <span>{part(day, { month: "short", year: "numeric" })}</span>
          </>
        ) : (
          <span>{event.date}</span>
        )}
      </div>
      <div className={s.ticketBody}>
        <p className={s.ticketKicker}>Tiket masuk</p>
        <h3>{event.title}</h3>
        {time ? <p className={s.time}>{time}</p> : null}
        {event.location ? <p className={s.place}>{event.location}</p> : null}
        {event.address ? <p className={s.address}>{event.address}</p> : null}
        {event.entertainment ? <p className={s.address}>Hiburan: {event.entertainment}</p> : null}
        {event.dressCode ? <p className={s.address}><strong>Dress code:</strong> {event.dressCode}</p> : null}
        <div className={s.actions}>
          {event.mapsUrl ? (
            <a className={s.button} href={event.mapsUrl} target="_blank" rel="noreferrer">
              <IconPin /> Lihat lokasi
            </a>
          ) : null}
          {cal ? (
            <a className={s.ghost} href={cal} target="_blank" rel="noreferrer">
              <IconCalendar /> Simpan ke kalender
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
