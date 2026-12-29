import { Figtree, Rakkas } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { OpeningProvider } from "@/components/invitation/opening";
import { mainEventDate, mediaUrl } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { Cloth, Cloud, Crescent, Hills, Kite, Mosque, Tumpal } from "./art";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Kain Sarung untuk khitanan: kain kotak-kotak, label tenun, songkok, masjid, dan layang-layang. */

const display = Rakkas({ preload: false, subsets: ["latin"], weight: "400", variable: "--ks-display" });
const sans = Figtree({ preload: false, subsets: ["latin"], variable: "--ks-sans" });

const PALETTE: Record<string, string> = { hijau: s.hijau, marun: s.marun, biru: s.biru };

const TEXT: SectionText = {
  person: "Putra kami",
  stories: "Cerita si anak saleh",
  countdown: "Menuju hari khitan",
  countdownDone: "Alhamdulillah, acaranya sudah tiba. Terima kasih atas doanya.",
  events: "Waktu dan tempat",
  gallery: "Galeri",
  gifts: "Tanda kasih",
  giftLead: "Doa Anda sudah lebih dari cukup bagi kami. Bagi yang ingin memberi tanda kasih, dapat melalui:",
  rsvp: "Konfirmasi kehadiran",
  rsvpLead: "Kabari kami apakah Anda bisa hadir, dan titipkan doa untuk putra kami.",
};

export default function KainSarung({ invitation, guestName }: TemplateProps) {
  const { content } = invitation;
  const o = resolveOptions(manifest, invitation.templateOptions, invitation.id);
  const child = content.couple.groom;
  const name = child.name || "Nama Anak";
  const main = mainEventDate(content);
  const guest = guestName ?? "Bapak/Ibu/Saudara/i";
  const yth = o.salutation === "yth";
  const text = { ...TEXT, stories: `Cerita ${name}` };
  const photo = mediaUrl(content.coverImage ?? child.image);
  const parents = [child.father, child.mother].filter(Boolean);

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${PALETTE[o.palette] ?? s.hijau} ${display.variable} ${sans.variable}`} data-kites={o.kites}>
        <Cover to={yth ? "Kepada Yth." : "Untuk"} guest={guest}>
          <p className={s.labelTop}>{o.eventName}</p>
          <Crescent className={s.labelMoon} />
          <h1 className={s.labelName}>{name}</h1>
          {main ? <p className={s.labelDate}>{part(main, { day: "numeric", month: "long", year: "numeric" })}</p> : null}
        </Cover>

        <main className={s.main}>
          <HeroStage id="awal" className={s.hero}>
            <div className={s.scene}>
              <span className={s.sun} aria-hidden="true" />
              <Cloud className={s.cloud1} />
              <Cloud className={s.cloud2} />
              <Cloud className={s.cloud3} />
              <Kite className={s.kite1} tone="a" />
              <Kite className={s.kite2} tone="b" />
              <Kite className={s.kite3} tone="c" />
              <div className={s.building}>
                <Mosque id="ks-kubah" className={s.mosque} />
                <div className={s.gate}>
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt={name} fetchPriority="high" />
                  ) : (
                    <Cloth id="ks-gerbang" scale={0.6} />
                  )}
                </div>
              </div>
              <Hills id="ks-bukit" className={s.hills} />
            </div>
            <div className={s.heroText}>
              <p className={s.step1}>{o.greeting === "islami" ? "Insyaallah akan dikhitan" : "Akan dikhitan"}</p>
              <h2 className={`${s.heroName} ${s.step2}`}>{name}</h2>
              {main ? <p className={`${s.heroDate} ${s.step3}`}>{part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p> : null}
            </div>
            <Tumpal id="ks-tumpal-hero" className={s.divider} />
          </HeroStage>

          <Sections
            invitation={invitation}
            guestName={guestName}
            guest={guest}
            to={yth ? "Yth." : "Untuk"}
            opening={o.opening}
            salam={o.greeting === "islami"}
            title={`Khitanan ${name}`}
            role="Putra"
            text={text}
            ornament={<Crescent />}
            bandArt={
              <>
                <Cloth id="ks-pita" className={s.bandCloth} scale={0.8} />
                <span className={s.bandShade} aria-hidden="true" />
              </>
            }
          />

          <footer className={s.footer}>
            <div className={s.night}>
              <span className={s.moon} aria-hidden="true" />
              <span className={s.stars} aria-hidden="true" />
              <Kite className={s.kite4} tone="b" />
              <div className={s.footerText}>
                <p>Terima kasih atas doa dan kehadiran Anda</p>
                {o.greeting === "islami" ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
                <p className={s.footerFrom}>Kami yang berbahagia,</p>
                <p className={s.footerName}>{parents.length
                    ? parents.map((p, i) => (
                        <span key={p}>
                          {i ? "& " : ""}
                          {p}
                        </span>
                      ))
                    : `Keluarga ${name}`}</p>
              </div>
              <Mosque id="ks-kubah-malam" className={s.nightMosque} />
              <Hills id="ks-bukit-malam" className={s.nightHills} />
            </div>
            <Credit invitation={invitation} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, text)} autoStart={o.autoScroll} startDelay={4600} />
      </div>
    </OpeningProvider>
  );
}
