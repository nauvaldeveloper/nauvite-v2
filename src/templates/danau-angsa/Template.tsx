import type { CSSProperties } from "react";
import { Alex_Brush, Gilda_Display, Mulish } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { DIR, Gazebo, Lake, Petals, PhotoArch, Swans, WindowPortrait } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Danau Angsa: lukisan cat air danau pagi hari, gazebo wisteria, dan sepasang angsa. */

const script = Alex_Brush({ preload: false, subsets: ["latin"], weight: "400", variable: "--da-script" });
const serif = Gilda_Display({ preload: false, subsets: ["latin"], weight: "400", variable: "--da-serif" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--da-sans" });

const TEXT: SectionText = {
  person: "Mempelai",
  stories: "Cerita kami",
  countdown: "Menuju hari pernikahan",
  countdownDone: "Hari bahagia kami sudah tiba.",
  events: "Waktu dan tempat",
  gallery: "Galeri",
  gifts: "Tanda kasih",
  giftLead: "Doa dan kehadiran Anda sudah lebih dari cukup. Kalau ingin mengirim tanda kasih, bisa lewat sini:",
  rsvp: "Konfirmasi kehadiran",
  rsvpLead: "Kabari kami apakah Anda bisa hadir, sekalian titip doa atau ucapan.",
};

export default function DanauAngsa({ invitation, guestName }: TemplateProps) {
  const { content } = invitation;
  const o = resolveOptions(manifest, invitation.templateOptions, invitation.id);
  const { groom, bride } = content.couple;
  const brideFirst = o.nameOrder === "wanita";
  const g = { person: groom, role: "Putra" as const, name: groom.name || "Mempelai Pria" };
  const b = { person: bride, role: "Putri" as const, name: bride.name || "Mempelai Wanita" };
  const [first, second] = brideFirst ? [b, g] : [g, b];
  const guest = guestName ?? "Tamu Undangan";
  const main = mainEventDate(content);
  const date = main ? part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : content.weddingDate;
  const len = { "--len": Math.max(first.name.length, second.name.length + 2, 6), "--all": first.name.length + second.name.length + 3 } as CSSProperties;
  const photo = o.centre === "foto" ? mediaUrl(content.coverImage ?? content.gallery[0]) || undefined : undefined;
  const islami = o.greeting === "islami";

  /* eslint-disable @next/next/no-img-element */
  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${script.variable} ${serif.variable} ${sans.variable}`} data-moving={o.moving}>
        <Cover guest={guest} photo={photo}>
          <p className={s.kicker}>Undangan pernikahan</p>
          <h1 className={s.names} style={len}>
            <span>{first.name}</span>
            <span>
              <i>&amp;</i> {second.name}
            </span>
          </h1>
        </Cover>

        <main className={s.main}>
          <HeroStage photo={Boolean(photo)}>
            <Lake />
            <div className={s.near}>
              {photo ? (
                <PhotoArch photo={photo} alt={coupleTitle(content, brideFirst)} />
              ) : (
                <>
                  <Gazebo />
                  <img className={s.couple} src={`${DIR}/pasangan-${o.couple}.webp`} alt="" />
                </>
              )}
            </div>
            <Swans />
            <div className={s.bank} aria-hidden="true" />
            <div className={`${s.vine} ${s.vineLeft}`} aria-hidden="true" />
            <div className={`${s.vine} ${s.vineRight}`} aria-hidden="true" />
            <div className={s.heroText} style={len}>
              <p className={s.kicker}>Kami menikah</p>
              <h2 className={s.oneLine}>
                {first.name} <i>&amp;</i> {second.name}
              </h2>
              {date ? <p className={s.date}>{date}</p> : null}
            </div>
            <Petals />
          </HeroStage>

          <Sections
            invitation={invitation}
            guestName={guestName}
            guest={guest}
            to="Yth."
            opening={o.opening}
            salam={islami}
            title={`Pernikahan ${coupleTitle(content, brideFirst)}`}
            role="Putra/Putri"
            text={TEXT}
            ornament={<img className={s.mark} src={`${DIR}/hiasan.webp`} alt="" loading="lazy" />}
            bandArt={
              <>
                <Lake lazy />
                <Swans />
              </>
            }
            people={
              <div className={s.people}>
                <Person {...first} />
                <span className={s.and} aria-hidden="true">
                  &amp;
                </span>
                <Person {...second} />
              </div>
            }
            storyArt={<img className={s.prop} src={`${DIR}/surat.webp`} alt="" loading="lazy" />}
            giftArt={<img className={s.boat} src={`${DIR}/perahu.webp`} alt="" loading="lazy" />}
          />

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <Lake lazy />
              <div className={s.footerText}>
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {islami ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
                <p className={s.oneLine} style={len}>
                  {first.name} <i>&amp;</i> {second.name}
                </p>
              </div>
              <Swans />
              <div className={s.bank} aria-hidden="true" />
            </div>
            <Credit invitation={invitation} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, TEXT)} autoStart={o.autoScroll} startDelay={7000} />
      </div>
    </OpeningProvider>
  );
}

function Person({ person, role, name }: { person: InvitationPerson; role: "Putra" | "Putri"; name: string }) {
  const parents = parentsText(person, role);
  return (
    <Reveal className={s.person}>
      <WindowPortrait image={person.image} name={name} />
      <h2>{person.fullname || name}</h2>
      {parents ? (
        <p className={s.parents}>
          {parents.prefix}
          {parents.names ? <strong>{parents.names}</strong> : null}
        </p>
      ) : null}
      {person.social ? (
        <a href={person.social.url} target="_blank" rel="noreferrer">
          <SocialIcon kind={person.social.kind} /> @{person.social.handle}
        </a>
      ) : null}
    </Reveal>
  );
}
