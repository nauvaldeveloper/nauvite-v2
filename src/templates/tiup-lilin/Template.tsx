import { Abril_Fatface, Bagel_Fat_One, Quicksand } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { OpeningProvider } from "@/components/invitation/opening";
import { mainEventDate, mediaUrl } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { Balloon, Bunting, CandleMark, Confetti, Slice } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Tiup Lilin untuk ulang tahun: kue bertingkat, lilin angka, konfeti, dan lelehan krim. */

const chunky = Bagel_Fat_One({ preload: false, subsets: ["latin"], weight: "400", variable: "--tl-chunky" });
const elegant = Abril_Fatface({ preload: false, subsets: ["latin"], weight: "400", variable: "--tl-elegant" });
const sans = Quicksand({ preload: false, subsets: ["latin"], variable: "--tl-sans" });

const PALETTE: Record<string, string> = { stroberi: s.stroberi, langit: s.langit, anggur: s.anggur, malam: s.malam };

const TEXT: SectionText = {
  person: "Yang berulang tahun",
  stories: "Dari tahun ke tahun",
  countdown: "Menuju tiup lilin",
  countdownDone: "Pestanya sudah tiba. Sampai ketemu!",
  events: "Waktu dan tempat",
  gallery: "Galeri",
  gifts: "Kado",
  giftLead: "Datang saja sudah bikin senang. Kalau tetap ingin memberi kado, bisa lewat sini:",
  rsvp: "Bisa datang?",
  rsvpLead: "Isi dulu ya, supaya kursi dan kuenya cukup. Titip doa atau ucapan juga boleh.",
};

export default function TiupLilin({ invitation, guestName }: TemplateProps) {
  const { content } = invitation;
  const o = resolveOptions(manifest, invitation.templateOptions, invitation.id);
  const child = content.couple.groom;
  const name = child.name || "Nama Kamu";
  const age = o.age.replace(/\D/g, "").slice(0, 3);
  const main = mainEventDate(content);
  const guest = guestName ?? "Teman-teman";
  const yth = o.salutation === "yth";
  const photo = mediaUrl(content.coverImage ?? child.image);
  const when = age ? `Ulang tahun ke-${age}` : "Ulang tahun";

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div
        className={`${s.root} ${PALETTE[o.palette] ?? s.stroberi} ${chunky.variable} ${elegant.variable} ${sans.variable}`}
        data-balloons={o.balloons}
      >
        <Cover to={yth ? "Kepada Yth." : "Untuk"} guest={guest} age={age}>
          <p className={s.coverWhen}>{when}</p>
          <h1 className={s.coverName}>{name}</h1>
          {main ? <p className={s.coverDate}>{part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p> : null}
        </Cover>

        <main className={s.main}>
          <HeroStage id="awal" className={s.hero}>
            <div className={s.scene}>
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.heroPhoto} src={photo} alt={name} fetchPriority="high" />
              ) : (
                <Slice className={s.heroSlice} />
              )}
              <span className={s.drip} aria-hidden="true" />
              <Confetti className={s.falling} count={16} />
              <Balloon className={s.balloon1} tone={0} i={0} />
              <Balloon className={s.balloon2} tone={3} i={1} />
              <Balloon className={s.balloon3} tone={1} i={2} />
            </div>
            <div className={s.piping} aria-hidden="true" />
            <div className={s.heroText}>
              {age ? (
                <p className={`${s.foil} ${s.step1}`} data-digits={age.length}>
                  <span aria-hidden="true">{age}</span>
                </p>
              ) : null}
              <h2 className={`${s.heroName} ${s.step2}`}>{name}</h2>
              <p className={`${s.heroWhen} ${s.step3}`}>{age ? `genap ${age} tahun` : "berulang tahun"}</p>
              {main ? <p className={`${s.heroDate} ${s.step3}`}>{part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p> : null}
            </div>
          </HeroStage>

          <Sections
            invitation={invitation}
            guestName={guestName}
            guest={guest}
            to={yth ? "Yth." : "Untuk"}
            opening={o.opening}
            salam={o.greeting === "islami"}
            title={`Ulang tahun ${name}`}
            role="Putra/Putri"
            text={TEXT}
            ornament={<CandleMark />}
            bandArt={<Bunting className={s.bandBunting} />}
          />

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <Balloon className={s.footBalloon1} tone={1} i={0} />
              <Balloon className={s.footBalloon2} tone={0} i={1} />
              <Slice className={s.slice} />
              <p>Terima kasih atas doa dan kehadirannya</p>
              {o.greeting === "islami" ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
              <p className={s.footerName}>{name}</p>
            </div>
            <Credit invitation={invitation} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, TEXT)} autoStart={o.autoScroll} startDelay={6000} />
      </div>
    </OpeningProvider>
  );
}
