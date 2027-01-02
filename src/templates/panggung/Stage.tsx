import type { CSSProperties, ReactNode } from "react";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import type { TemplateManifest } from "../manifest";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import b from "./base.module.css";
import { Cover, HeroStage } from "./parts";

/**
 * Kerangka tema "panggung": satu adegan besar yang sama dipakai sampul dan halaman pertama.
 * Tema hanya memberi adegannya, warnanya, dan hiasannya.
 */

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

export type StageTheme = {
  manifest: TemplateManifest;
  /** Kelas warna tema dan variabel hurufnya. */
  className: string;
  /** Nama di sampul: ditumpuk tiga baris, atau satu baris. */
  coverNames: "stack" | "line";
  /** Kata di antara dua nama. */
  and: string;
  coverDate?: boolean;
  button: string;
  icon: ReactNode;
  /** Foto kalian (atau inisial kalau fotonya belum ada), lalu inisial untuk hiasan seperti medali. */
  scene: (photo: ReactNode, initials: [string, string]) => ReactNode;
  /** Hiasan di sekeliling foto mempelai. */
  frame: ReactNode;
  ornament: ReactNode;
  bandArt: ReactNode;
  storyArt?: ReactNode;
  giftArt?: ReactNode;
  /** Hiasan penutup. Bentuk fungsi menerima inisial, sama seperti scene. */
  footerArt: ReactNode | ((initials: [string, string]) => ReactNode);
  /** Jeda sebelum gulir otomatis, supaya adegannya selesai dulu. */
  startDelay: number;
};

/* eslint-disable @next/next/no-img-element */
export function Stage({ invitation, guestName, theme }: TemplateProps & { theme: StageTheme }) {
  const { content } = invitation;
  const o = resolveOptions(theme.manifest, invitation.templateOptions, invitation.id);
  const { groom, bride } = content.couple;
  const brideFirst = o.nameOrder === "wanita";
  const g = { person: groom, role: "Putra" as const, name: groom.name || "Mempelai Pria" };
  const w = { person: bride, role: "Putri" as const, name: bride.name || "Mempelai Wanita" };
  const [first, second] = brideFirst ? [w, g] : [g, w];
  const guest = guestName ?? "Tamu Undangan";
  const main = mainEventDate(content);
  const date = main ? part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : content.weddingDate;
  const len = {
    "--len": Math.max(first.name.length, second.name.length, 5),
    "--all": first.name.length + second.name.length + 3,
  } as CSSProperties;
  const cover = mediaUrl(content.coverImage ?? content.gallery[0]) || undefined;
  const initials: [string, string] = [first.name.charAt(0), second.name.charAt(0)];
  const islami = o.greeting === "islami";
  const names = (
    <>
      <span>{first.name}</span> <i>{theme.and}</i> <span>{second.name}</span>
    </>
  );
  const photo = cover ? (
    <img src={cover} alt={coupleTitle(content, brideFirst)} />
  ) : (
    <p className={b.initials} data-el="initials" aria-hidden="true">
      {first.name.charAt(0)}
      <i>{theme.and}</i>
      {second.name.charAt(0)}
    </p>
  );

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${b.root} ${theme.className}`} data-moving={o.moving}>
        <Cover guest={guest} button={theme.button} icon={theme.icon}>
          <p className={b.kicker}>Undangan pernikahan</p>
          <h1 className={theme.coverNames === "stack" ? b.names : b.oneLine} data-el="names" style={len}>
            {names}
          </h1>
          {theme.coverDate && date ? <p className={b.date}>{date}</p> : null}
        </Cover>

        <span className={b.shore} aria-hidden="true" />
        <main className={b.main} data-el="main">
          <HeroStage>
            {theme.scene(photo, initials)}
            <div className={b.heroText} data-el="hero-text" style={len}>
              <p className={b.kicker}>Kami menikah</p>
              <h2 className={b.oneLine} data-el="names">
                {names}
              </h2>
              {date ? <p className={b.date}>{date}</p> : null}
            </div>
          </HeroStage>

          <Sections
            invitation={invitation}
            guestName={guestName}
            guest={guest}
            to="Yth."
            opening={String(o.opening)}
            salam={islami}
            title={`Pernikahan ${coupleTitle(content, brideFirst)}`}
            role="Putra/Putri"
            text={TEXT}
            ornament={theme.ornament}
            bandArt={theme.bandArt}
            people={
              <div className={b.people}>
                <Person {...first} frame={theme.frame} />
                <span className={b.and} data-el="and" aria-hidden="true">
                  {theme.and}
                </span>
                <Person {...second} frame={theme.frame} />
              </div>
            }
            storyArt={theme.storyArt}
            giftArt={theme.giftArt}
          />

          <footer className={b.footer} data-el="footer">
            <div className={b.footerScene}>
              {typeof theme.footerArt === "function" ? theme.footerArt(initials) : theme.footerArt}
              <div className={b.footerText} data-el="footer-text">
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {islami ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
                <p className={b.oneLine} data-el="names" style={len}>
                  {names}
                </p>
              </div>
            </div>
            <Credit invitation={invitation} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, TEXT)} autoStart={Boolean(o.autoScroll)} startDelay={theme.startDelay} />
      </div>
    </OpeningProvider>
  );
}

function Person({ person, role, name, frame }: { person: InvitationPerson; role: "Putra" | "Putri"; name: string; frame: ReactNode }) {
  const parents = parentsText(person, role);
  return (
    <Reveal className={b.person}>
      <div className={b.portrait} data-el="portrait">
        {person.image ? (
          <img className={b.portraitPhoto} data-el="portrait-photo" src={mediaUrl(person.image)} alt={name} loading="lazy" />
        ) : (
          <span className={`${b.portraitPhoto} ${b.portraitLetter}`} data-el="portrait-photo" aria-hidden="true">
            {name.charAt(0)}
          </span>
        )}
        {frame}
      </div>
      <h2>{person.fullname || name}</h2>
      {parents ? (
        <p className={b.parents}>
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
