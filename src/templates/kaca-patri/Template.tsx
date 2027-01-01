import { Forum, Mulish } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { DIR, Garden, WindowPortrait, type Place } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Kaca Patri: pintu kaca yang terbuka ke taman pagi, dengan masjid, gereja, atau taman saja. */

const head = Forum({ preload: false, subsets: ["latin"], weight: "400", variable: "--kp-head" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--kp-sans" });

const SALAM: Record<Place, { open: string | boolean; close: string | null }> = {
  islami: { open: true, close: "Wassalamu\u2019alaikum warahmatullahi wabarakatuh" },
  kristen: { open: "Salam sejahtera dalam kasih Tuhan", close: "Tuhan Yesus memberkati" },
  taman: { open: false, close: null },
};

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

export default function KacaPatri({ invitation, guestName }: TemplateProps) {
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
  const names = (
    <span className={s.names} data-long={Math.max(first.name.length, second.name.length) > 9}>
      <span>{first.name}</span>
      <span>
        <i>&amp;</i> {second.name}
      </span>
    </span>
  );
  const place = (o.palette in SALAM ? o.palette : "islami") as Place;
  const pair = o.couple === "ikut" ? (place === "islami" ? "hijab" : "gaun") : o.couple;
  const salam = SALAM[place];

  /* eslint-disable @next/next/no-img-element */
  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${head.variable} ${sans.variable}`} data-moving={o.moving} data-place={place}>
        <Cover guest={guest}>
          <img className={s.doves} src={`${DIR}/merpati.webp`} alt="" />
          <p className={s.kicker}>Undangan pernikahan</p>
          <h1>{names}</h1>
        </Cover>

        <main className={s.main}>
          <HeroStage>
            <Garden place={place} />
            <div className={s.heroText}>
              <p className={s.kicker}>Kami menikah</p>
              <h2>{names}</h2>
              {date ? <p className={s.date}>{date}</p> : null}
            </div>
            <img className={s.couple} src={`${DIR}/pengantin-${pair}.webp`} alt="" />
            <div className={s.front} aria-hidden="true" />
          </HeroStage>

          <Sections
            invitation={invitation}
            guestName={guestName}
            guest={guest}
            to="Yth."
            opening={o.opening}
            salam={salam.open}
            title={`Pernikahan ${coupleTitle(content, brideFirst)}`}
            role="Putra/Putri"
            text={TEXT}
            ornament={<img className={s.mark} src={`${DIR}/merpati.webp`} alt="" loading="lazy" />}
            bandArt={<Garden place="taman" lazy />}
            people={
              <div className={s.people}>
                <Person {...first} />
                <span className={s.and} aria-hidden="true">
                  &amp;
                </span>
                <Person {...second} />
              </div>
            }
          />

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <Garden place={place} lazy />
              <div className={s.footerText}>
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {salam.close ? <p>{salam.close}</p> : null}
                <p className={s.footerNames}>{names}</p>
              </div>
              <div className={s.front} aria-hidden="true" />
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
