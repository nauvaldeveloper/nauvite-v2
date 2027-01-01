import { DynaPuff, Nunito } from "next/font/google";
import { GuideDock } from "@/components/invitation/guide-dock";
import { OpeningProvider } from "@/components/invitation/opening";
import { mainEventDate, mediaUrl } from "@/lib/invitation/format";
import { Credit, part, sectionItems, Sections, type SectionText } from "../acara/Sections";
import { resolveOptions } from "../options";
import type { TemplateProps } from "../types";
import { AgeBadge, Bow, World, type Scene } from "./art";
import { Face, Friend, Peek, type Kind } from "./friends";
import manifest from "./manifest";
import { Cover, HeroStage } from "./parts";
import s from "./template.module.css";

/** Tema Teman Pesta untuk ulang tahun anak: kue ulang tahun ditemani karakter kartun buatan sendiri. */

const puffy = DynaPuff({ preload: false, subsets: ["latin"], variable: "--kk-puffy" });
const sans = Nunito({ preload: false, subsets: ["latin"], variable: "--kk-sans" });

const KINDS: Kind[] = ["kucing", "peri", "dino", "astronot", "unicorn", "lila"];

const TEXT: SectionText = {
  person: "Yang berulang tahun",
  stories: "Dari kecil sampai sekarang",
  countdown: "Berapa hari lagi?",
  countdownDone: "Pestanya sudah tiba. Sampai ketemu!",
  events: "Kapan dan di mana",
  gallery: "Foto-foto",
  gifts: "Kado",
  giftLead: "Kamu datang saja sudah jadi kado. Kalau tetap ingin memberi, bisa lewat sini:",
  rsvp: "Ikut pestanya?",
  rsvpLead: "Isi dulu ya, supaya kue dan bingkisannya cukup. Titip doa atau ucapan juga boleh.",
};

export default function TemanPesta({ invitation, guestName }: TemplateProps) {
  const { content } = invitation;
  const o = resolveOptions(manifest, invitation.templateOptions, invitation.id);
  const friend = KINDS.find((x) => x === o.palette) ?? "kucing";
  const own = o.palette === "stiker";
  const k: Scene = own ? "stiker" : friend;
  const stickers = { cover: mediaUrl(o.stickerCover?.src), party: mediaUrl(o.stickerParty?.src) };
  const heroSticker = mediaUrl(o.stickerHero?.src) ?? stickers.party ?? stickers.cover;
  const lastSticker = stickers.party ?? heroSticker;
  const child = content.couple.groom;
  const name = child.name || "Nama Kamu";
  const age = o.age.replace(/\D/g, "").slice(0, 3);
  const main = mainEventDate(content);
  const guest = guestName ?? "Teman-teman";
  const yth = o.salutation === "yth";
  const photo = mediaUrl(content.coverImage ?? child.image);
  const date = main ? part(main, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : null;

  return (
    <OpeningProvider music={mediaUrl(content.music)}>
      <div className={`${s.root} ${s[k]} ${puffy.variable} ${sans.variable}`} data-moving={o.moving}>
        <Cover to={yth ? "Kepada Yth." : "Untuk"} guest={guest} k={k} age={age} stickers={own ? stickers : undefined}>
          <p className={s.coverWhen}>{age ? `Ulang tahun ke-${age}` : "Pesta ulang tahun"}</p>
          <h1 className={s.name}>{name}</h1>
          {date ? <p className={s.coverDate}>{date}</p> : null}
        </Cover>

        <main className={s.main}>
          <HeroStage id="awal" className={s.hero}>
            <World k={k} />
            <div className={`${s.stage} ${s.step1}`}>
              {photo ? (
                <div className={`${s.frame} ${own ? s.ownFrame : ""}`}>
                  {own ? <Bow className={s.topBow} /> : <Peek k={friend} className={s.peek} />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt={name} fetchPriority="high" />
                  {own && heroSticker ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={s.sticker} src={heroSticker} alt="" />
                  ) : null}
                  {age ? <AgeBadge age={age} className={s.age} /> : null}
                </div>
              ) : (
                <div className={s.solo}>
                  {own ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    heroSticker ? <img className={s.soloFriend} src={heroSticker} alt="" /> : <Bow className={s.soloFriend} />
                  ) : (
                    <Friend k={friend} className={s.soloFriend} />
                  )}
                  {age ? <AgeBadge age={age} className={s.age} /> : null}
                </div>
              )}
            </div>
            <div className={s.heroText}>
              <h2 className={`${s.name} ${s.step2}`}>{name}</h2>
              <div className={`${s.heroNote} ${s.step3}`}>
                <p className={s.heroWhen}>{age ? `mau ulang tahun ke-${age}` : "mau ulang tahun"}</p>
                {date ? <p className={s.heroDate}>{date}</p> : null}
              </div>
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
            ornament={own ? <Bow className={s.mark} /> : <Face k={friend} className={s.mark} />}
            bandArt={<World k={k} />}
          />

          <footer className={s.footer}>
            <div className={s.footerScene}>
              <World k={k} />
              <p>Terima kasih, sampai ketemu di pesta</p>
              {o.greeting === "islami" ? <p>Wassalamu&rsquo;alaikum warahmatullahi wabarakatuh</p> : null}
              <p className={s.name}>{name}</p>
              {own ? (
                // eslint-disable-next-line @next/next/no-img-element
                lastSticker ? <img className={s.footerFriend} src={lastSticker} alt="" loading="lazy" /> : null
              ) : (
                <Friend k={friend} className={s.footerFriend} />
              )}
            </div>
            <Credit invitation={invitation} plain={own} />
          </footer>
        </main>

        <GuideDock items={sectionItems(invitation, TEXT)} autoStart={o.autoScroll} startDelay={6500} />
      </div>
    </OpeningProvider>
  );
}
