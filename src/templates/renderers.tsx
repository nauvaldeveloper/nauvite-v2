import type { CSSProperties } from "react";
import type { TemplateProps } from "./types";
import SolidEditorial from "./solid-editorial/Template";
import Signature, { PALETTE_VARIANT } from "./signature/Template";
import Illustrated from "./illustrated/Template";
import Adat from "./adat/Template";
import KoranPagi from "./koran-pagi/Template";
import PiringanHitam from "./piringan-hitam/Template";
import Herbarium from "./herbarium/Template";
import PasarMalam from "./pasar-malam/Template";
import CoretanKita from "./coretan-kita/Template";
import SatuGaris from "./satu-garis/Template";
import DanauAngsa from "./danau-angsa/Template";
import MalamTeratai from "./malam-teratai/Template";
import RumahKaca from "./rumah-kaca/Template";
import KotakCincin from "./kotak-cincin/Template";
import AmplopBeludru from "./amplop-beludru/Template";
import AmplopTaman from "./amplop-taman/Template";
import TudungPengantin from "./tudung-pengantin/Template";
import KipasSutra from "./kipas-sutra/Template";
import GulunganSurat from "./gulungan-surat/Template";
import TamanKertas from "./taman-kertas/Template";
import TiraiBeludru from "./tirai-beludru/Template";
import JendelaToskana from "./jendela-toskana/Template";
import SeribuLentera from "./seribu-lentera/Template";
import KupuBiru from "./kupu-biru/Template";
import BerandaSakura from "./beranda-sakura/Template";
import KabutPinus from "./kabut-pinus/Template";
import AmplopUkir from "./amplop-ukir/Template";
import NegeriRajut from "./negeri-rajut/Template";
import KacaPatri from "./kaca-patri/Template";
import TiketKereta from "./tiket-kereta/Template";
import SuratCinta from "./surat-cinta/Template";
import AlbumPolaroid from "./album-polaroid/Template";
import LengkungBoho from "./lengkung-boho/Template";
import SenjaPantai from "./senja-pantai/Template";
import KebunTeh from "./kebun-teh/Template";
import PasporCinta from "./paspor-cinta/Template";
import SampulMajalah from "./sampul-majalah/Template";
import KainSarung from "./kain-sarung/Template";
import TemanPesta from "./teman-pesta/Template";
import TiupLilin from "./tiup-lilin/Template";
import { resolveOptions } from "./options";
import royalGold from "./royal-gold/manifest";
import { occasionOf } from "@/lib/invitation/occasion";
import sageGarden from "./sage-garden/manifest";
import sageGardenTheme from "./sage-garden/theme";
import dustyRose from "./dusty-rose/manifest";
import dustyRoseTheme from "./dusty-rose/theme";
import dustyBlue from "./dusty-blue/manifest";
import dustyBlueTheme from "./dusty-blue/theme";
import melatiPutih from "./melati-putih/manifest";
import melatiPutihTheme from "./melati-putih/theme";
import burgundy from "./burgundy/manifest";
import burgundyTheme from "./burgundy/theme";
import lavenderMist from "./lavender-mist/manifest";
import lavenderMistTheme from "./lavender-mist/theme";
import sundaneseElegance from "./sundanese-elegance/manifest";
import sundaneseEleganceTheme from "./sundanese-elegance/theme";
import javaneseKeraton from "./javanese-keraton/manifest";
import javaneseKeratonTheme from "./javanese-keraton/theme";
import betawiHeritage from "./betawi-heritage/manifest";
import betawiHeritageTheme from "./betawi-heritage/theme";
import batakUlos from "./batak-ulos/manifest";
import batakUlosTheme from "./batak-ulos/theme";
import minangSongket from "./minang-songket/manifest";
import minangSongketTheme from "./minang-songket/theme";
import islamiZamrud from "./islami-zamrud/manifest";
import islamiZamrudTheme from "./islami-zamrud/theme";
import baliDewata from "./bali-dewata/manifest";
import baliDewataTheme from "./bali-dewata/theme";
import indiaMahal from "./india-mahal/manifest";
import indiaMahalTheme from "./india-mahal/theme";
import indiaGulabi from "./india-gulabi/manifest";
import indiaGulabiTheme from "./india-gulabi/theme";

/**
 * Panjang nama terpanjang (utuh dan per kata), dipakai CSS tema untuk mengecilkan
 * nama panjang supaya tidak keluar layar atau terpotong di tengah kata.
 */
function nameLengths({ invitation }: TemplateProps) {
  const { groom, bride } = invitation.content.couple;
  const single = occasionOf(invitation.templateId) !== "pernikahan";
  const names = single ? [groom.name || "Nama Anak"] : [groom.name || "Mempelai Pria", bride.name || "Mempelai Wanita"];
  const longest = (list: string[]) => Math.max(1, ...list.map((s) => s.length));
  return {
    display: "contents",
    "--name-len": longest(names),
    "--word-len": longest(names.flatMap((n) => n.split(/\s+/))),
  } as CSSProperties;
}

export function RenderTemplate(props: TemplateProps) {
  return (
    <div style={nameLengths(props)}>
      <Template {...props} />
    </div>
  );
}

/**
 * Memilih komponen tampilan sesuai template undangan. Dipisah dari registry.ts
 * supaya katalog dan editor cukup memuat manifest tanpa ikut memuat tampilan.
 *
 * Menambah template: tambahkan satu `case` di sini.
 */
function Template(props: TemplateProps) {
  switch (props.invitation.templateId) {
    case "solid-editorial":
      return <SolidEditorial {...props} />;
    case "sage-garden":
      return <Illustrated {...props} theme={sageGardenTheme} manifest={sageGarden} />;
    case "dusty-rose":
      return <Illustrated {...props} theme={dustyRoseTheme} manifest={dustyRose} />;
    case "dusty-blue":
      return <Illustrated {...props} theme={dustyBlueTheme} manifest={dustyBlue} />;
    case "melati-putih":
      return <Illustrated {...props} theme={melatiPutihTheme} manifest={melatiPutih} />;
    case "burgundy":
      return <Illustrated {...props} theme={burgundyTheme} manifest={burgundy} />;
    case "lavender-mist":
      return <Illustrated {...props} theme={lavenderMistTheme} manifest={lavenderMist} />;
    case "sundanese-elegance":
      return <Adat {...props} theme={sundaneseEleganceTheme} manifest={sundaneseElegance} />;
    case "javanese-keraton":
      return <Adat {...props} theme={javaneseKeratonTheme} manifest={javaneseKeraton} />;
    case "betawi-heritage":
      return <Adat {...props} theme={betawiHeritageTheme} manifest={betawiHeritage} />;
    case "batak-ulos":
      return <Adat {...props} theme={batakUlosTheme} manifest={batakUlos} />;
    case "minang-songket":
      return <Adat {...props} theme={minangSongketTheme} manifest={minangSongket} />;
    case "islami-zamrud":
      return <Adat {...props} theme={islamiZamrudTheme} manifest={islamiZamrud} />;
    case "bali-dewata":
      return <Adat {...props} theme={baliDewataTheme} manifest={baliDewata} />;
    case "india-mahal":
      return <Adat {...props} theme={indiaMahalTheme} manifest={indiaMahal} />;
    case "india-gulabi":
      return <Adat {...props} theme={indiaGulabiTheme} manifest={indiaGulabi} />;
    case "koran-pagi":
      return <KoranPagi {...props} />;
    case "piringan-hitam":
      return <PiringanHitam {...props} />;
    case "herbarium":
      return <Herbarium {...props} />;
    case "pasar-malam":
      return <PasarMalam {...props} />;
    case "coretan-kita":
      return <CoretanKita {...props} />;
    case "satu-garis":
      return <SatuGaris {...props} />;
    case "malam-teratai":
      return <MalamTeratai {...props} />;
    case "rumah-kaca":
      return <RumahKaca {...props} />;
    case "kotak-cincin":
      return <KotakCincin {...props} />;
    case "amplop-beludru":
      return <AmplopBeludru {...props} />;
    case "amplop-taman":
      return <AmplopTaman {...props} />;
    case "tudung-pengantin":
      return <TudungPengantin {...props} />;
    case "kipas-sutra":
      return <KipasSutra {...props} />;
    case "gulungan-surat":
      return <GulunganSurat {...props} />;
    case "taman-kertas":
      return <TamanKertas {...props} />;
    case "tirai-beludru":
      return <TiraiBeludru {...props} />;
    case "jendela-toskana":
      return <JendelaToskana {...props} />;
    case "seribu-lentera":
      return <SeribuLentera {...props} />;
    case "kupu-biru":
      return <KupuBiru {...props} />;
    case "beranda-sakura":
      return <BerandaSakura {...props} />;
    case "kabut-pinus":
      return <KabutPinus {...props} />;
    case "amplop-ukir":
      return <AmplopUkir {...props} />;
    case "danau-angsa":
      return <DanauAngsa {...props} />;
    case "negeri-rajut":
      return <NegeriRajut {...props} />;
    case "kaca-patri":
      return <KacaPatri {...props} />;
    case "tiket-kereta":
      return <TiketKereta {...props} />;
    case "surat-cinta":
      return <SuratCinta {...props} />;
    case "album-polaroid":
      return <AlbumPolaroid {...props} />;
    case "lengkung-boho":
      return <LengkungBoho {...props} />;
    case "senja-pantai":
      return <SenjaPantai {...props} />;
    case "kebun-teh":
      return <KebunTeh {...props} />;
    case "paspor-cinta":
      return <PasporCinta {...props} />;
    case "sampul-majalah":
      return <SampulMajalah {...props} />;
    case "kain-sarung":
      return <KainSarung {...props} />;
    case "tiup-lilin":
      return <TiupLilin {...props} />;
    case "teman-pesta":
      return <TemanPesta {...props} />;
    case "royal-gold": {
      const { palette } = resolveOptions(royalGold, props.invitation.templateOptions, props.invitation.id);
      return <Signature {...props} variant={PALETTE_VARIANT[palette] ?? "royal-gold"} />;
    }
    case "floral-light":
    case "midnight-dark":
      return <Signature {...props} variant={props.invitation.templateId} />;
    default:
      // Template yang belum dipindahkan dari v1 sementara memakai tampilan Clean
      // supaya undangannya tetap bisa dibuka.
      return <SolidEditorial {...props} />;
  }
}
