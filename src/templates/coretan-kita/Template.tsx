import type { CSSProperties } from "react";
import { Shantell_Sans } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { SocialIcon } from "@/components/invitation/icons";
import { OpeningProvider } from "@/components/invitation/opening";
import { Reveal } from "@/components/invitation/reveal";
import type { InvitationPerson } from "@/lib/invitation/content";
import { coupleTitle, mainEventDate, mediaUrl, parentsText } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { Circled, Doodle, Frame, Ride, Rope, Underline } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Coretan Kita: coretan spidol satu warna, foto hitam putih, dan pengantin naik vespa. */

const hand = Shantell_Sans({ preload: false, subsets: ["latin"], axes: ["BNCE", "INFM"], variable: "--ck-hand" });

const TEXT: SectionText = {
  person: "Yang mau nikah",
  stories: "Ceritanya begini",
  countdown: "Tinggal sebentar lagi",
  countdownDone: "Hari ini harinya!",
  events: "Catat waktunya",
  gallery: "Foto-foto kami",
  gifts: "Kirim kado",
  giftLead: "Datang saja kami sudah senang. Kalau tetap mau kirim kado, bisa lewat sini:",
  rsvp: "Bisa datang?",
  rsvpLead: "Kabari kami ya, sekalian titip doa atau ucapan.",
};

export default function CoretanKita({ invitation, guestName }: TemplateProps) {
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
  const names = `${first.name} & ${second.name}`;
  const len = { "--len": names.length } as CSSProperties;
  const photos = [...new Set([content.coverImage, ...content.gallery].filter((p): p is string => Boolean(p)))].slice(0, 5);
  const islami = o.greeting === "islami";
  const headline = o.headline.trim() || "Kami menikah!";
  const longest = Math.max(...headline.split(/\s+/).map((w) => w.length), Math.ceil(headline.length / 2), 6);

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${hand.variable}`} data-palette={o.palette} data-moving={o.moving}>
        <Cover guest={guest}>
          <h1 className={s.headline} style={{ "--len": longest } as CSSProperties}>
            {headline}
          </h1>
          <Underline />
          <p className={s.coverNames} style={len}>
            {names}
          </p>
          {date ? <p className={s.coverDate}>{date}</p> : null}
        </Cover>

        <main className={s.main}>
          <HeroStage>
            <Rope photos={photos} alt={coupleTitle(content, brideFirst)} />
            <div className={s.heroText}>
              <p>Kami menikah</p>
              <h2 className={s.names} style={len}>
                {names}
              </h2>
              {date ? <Circled>{date}</Circled> : null}
            </div>
          </HeroStage>

          <div className={s.sheet}>
            <Sections
              invitation={invitation}
              guestName={guestName}
              guest={guest}
              to="Halo"
              opening={o.opening}
              salam={islami}
              title={`Pernikahan ${coupleTitle(content, brideFirst)}`}
              role="Putra/Putri"
              text={TEXT}
              ornament={null}
              bandArt={<Ride />}
              people={
                <div className={s.people}>
                  <Doodle name="sepatu" width="min(44vw, 180px)" />
                  <Person {...first} />
                  <span className={s.and} aria-hidden="true">
                    &amp;
                  </span>
                  <Person {...second} />
                </div>
              }
              storyArt={<Doodle name="burung" width="min(56vw, 230px)" />}
              giftArt={<Doodle name="kado" width="min(30vw, 118px)" />}
              headArt={{
                events: <Doodle name="tenda" width="min(48vw, 190px)" />,
                gallery: <Doodle name="kucing" width="min(27vw, 104px)" />,
                rsvp: <Doodle name="buku" width="min(42vw, 166px)" />,
              }}
            />
          </div>

          <footer className={s.footer}>
            <Reveal className={s.footerText}>
              <Doodle name="tumpeng" width="min(42vw, 170px)" />
              <p>Terima kasih sudah baca sampai bawah.</p>
              {islami ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
              <p className={s.names} style={len}>
                {names}
              </p>
            </Reveal>
            <Ride />
            <div className={s.credit}>
              <Credit invitation={invitation} />
            </div>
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
      <div className={s.portrait} data-role={role}>
        <Frame src={person.image} alt={name} lazy>
          <Doodle name={role === "Putra" ? "pria" : "wanita"} width="100%" />
        </Frame>
      </div>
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
