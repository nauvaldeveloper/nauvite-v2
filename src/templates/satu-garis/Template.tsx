import type { CSSProperties } from "react";
import { Hanken_Grotesk, Italiana } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { Arch, LineArt } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Satu Garis: satu garis tipis yang menggambar seluruh undangan, dengan foto hitam putih. */

const title = Italiana({ preload: false, subsets: ["latin"], weight: "400", variable: "--sg-title" });
const sans = Hanken_Grotesk({ preload: false, subsets: ["latin"], variable: "--sg-sans" });

const TEXT: SectionText = {
  person: "Mempelai",
  stories: "Perjalanan kami",
  countdown: "Menuju hari itu",
  countdownDone: "Hari bahagia kami sudah tiba.",
  events: "Waktu dan tempat",
  gallery: "Galeri",
  gifts: "Tanda kasih",
  giftLead: "Kehadiran dan doa Anda sudah lebih dari cukup. Kalau ingin mengirim tanda kasih, bisa lewat sini:",
  rsvp: "Konfirmasi kehadiran",
  rsvpLead: "Kabari kami apakah Anda bisa hadir, sekalian titip doa atau ucapan.",
};

export default function SatuGaris({ invitation, guestName }: TemplateProps) {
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
  const len = {
    "--len": Math.max(first.name.length, second.name.length, 5),
    "--all": first.name.length + second.name.length + 3,
  } as CSSProperties;
  const long = first.name.length + second.name.length > 16;
  const photo = mediaUrl(content.coverImage ?? content.gallery[0]) || undefined;
  const islami = o.greeting === "islami";
  const couple = o.couple === "sanggul" ? "sanggul" : "hijab";

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${title.variable} ${sans.variable}`} data-palette={o.palette} data-drawing={o.drawing}>
        <Cover
          guest={guest}
          art={<LineArt name={couple} className={s.faces} />}
          names={
            <h1 className={s.names} style={len}>
              <span>{first.name}</span>
              <i>&amp;</i>
              <span>{second.name}</span>
            </h1>
          }
        />

        <main className={s.main}>
          <HeroStage>
            <Arch src={photo} alt={coupleTitle(content, brideFirst)} className={s.heroArch}>
              <LineArt name={couple} />
            </Arch>
            <div className={s.heroText} style={len}>
              <p>Kami menikah</p>
              <h2 className={s.oneLine} data-long={long}>
                <span>{first.name}</span> <span>&amp; {second.name}</span>
              </h2>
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
            ornament={null}
            bandArt={
              <Reveal className={s.walk}>
                <LineArt name="jalan" />
              </Reveal>
            }
            people={
              <div className={s.people}>
                <Person {...first} />
                <Person {...second} />
              </div>
            }
            storyArt={<LineArt name="cincin" className={s.art} />}
            giftArt={<LineArt name="kado" className={s.art} />}
            headArt={{
              events: <LineArt name="tenda" className={s.art} />,
              gallery: <LineArt name="kamera" className={s.art} />,
              rsvp: <LineArt name="surat" className={s.art} />,
            }}
          />

          <footer className={s.footer}>
            <Reveal className={s.footerText}>
              <LineArt name="buket" className={s.art} />
              <p>Terima kasih atas doa dan kehadiran Anda</p>
              {islami ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
              <p className={s.oneLine} data-long={long} style={len}>
                <span>{first.name}</span> <span>&amp; {second.name}</span>
              </p>
            </Reveal>
            <Credit invitation={invitation} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, TEXT)} autoStart={o.autoScroll} startDelay={6500} />
      </div>
    </OpeningProvider>
  );
}

function Person({ person, role, name }: { person: InvitationPerson; role: "Putra" | "Putri"; name: string }) {
  const parents = parentsText(person, role);
  return (
    <Reveal className={s.person}>
      <Arch src={mediaUrl(person.image) || undefined} alt={name} lazy>
        <span aria-hidden="true">{name.charAt(0)}</span>
      </Arch>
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
