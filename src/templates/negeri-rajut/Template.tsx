import type { CSSProperties } from "react";
import { Leckerli_One, Nunito } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { Cloud, DIR, Sky, Valley, WreathPortrait } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Negeri Rajut: lembah dari benang rajut. Mempelai berangkat naik balon udara. */

const yarn = Leckerli_One({ preload: false, subsets: ["latin"], weight: "400", variable: "--nr-sign" });
const sans = Nunito({ preload: false, subsets: ["latin"], variable: "--nr-sans" });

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

export default function NegeriRajut({ invitation, guestName }: TemplateProps) {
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
    <span className={s.names} style={{ "--len": Math.max(first.name.length, second.name.length + 2, 7) } as CSSProperties}>
      <span className={s.yarn}>{first.name}</span>
      <span className={s.yarn}>&amp; {second.name}</span>
    </span>
  );
  const islami = o.greeting === "islami";

  /* eslint-disable @next/next/no-img-element */
  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${yarn.variable} ${sans.variable}`} data-moving={o.moving}>
        <Cover guest={guest}>
          <p className={s.kicker}>Undangan pernikahan</p>
          <h1>{names}</h1>
        </Cover>

        <main className={s.main}>
          <HeroStage>
            <Sky />
            <Cloud className={s.drift1} />
            <div className={s.ascend}>
              <img className={s.float} src={`${DIR}/pasangan-${o.couple}.webp`} alt="" />
            </div>
            <Cloud className={s.sideLeft} />
            <Cloud className={s.sideRight} />
            <div className={s.nameCloud}>
              <p className={s.kicker}>Kami menikah</p>
              <h2>{names}</h2>
              {date ? <p className={s.date}>{date}</p> : null}
            </div>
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
            ornament={<img className={s.mark} src={`${DIR}/balon.webp`} alt="" loading="lazy" />}
            bandArt={<Sky lazy />}
            people={
              <div className={s.people}>
                <Person {...first} />
                <span className={s.and} aria-hidden="true">
                  <span className={s.yarn}>&amp;</span>
                </span>
                <Person {...second} />
              </div>
            }
            storyArt={<img className={s.prop} src={`${DIR}/burung.webp`} alt="" loading="lazy" />}
            giftArt={<img className={s.prop} src={`${DIR}/kado.webp`} alt="" loading="lazy" />}
          />

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <Valley lazy />
              <div className={s.footerText}>
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {islami ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
                <p className={s.footerNames}>{names}</p>
              </div>
              <img className={s.footerBalloon} src={`${DIR}/pasangan-${o.couple}.webp`} alt="" loading="lazy" />
              <div className={s.garden} aria-hidden="true" />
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
      <WreathPortrait image={person.image} name={name} />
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
