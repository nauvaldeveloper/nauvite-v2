import type { TemplateManifest } from "./manifest";
import royalGold from "./royal-gold/manifest";
import floralLight from "./floral-light/manifest";
import midnightDark from "./midnight-dark/manifest";
import solidEditorial from "./solid-editorial/manifest";
import sundaneseElegance from "./sundanese-elegance/manifest";
import betawiHeritage from "./betawi-heritage/manifest";
import javaneseKeraton from "./javanese-keraton/manifest";
import batakUlos from "./batak-ulos/manifest";
import minangSongket from "./minang-songket/manifest";
import islamiZamrud from "./islami-zamrud/manifest";
import baliDewata from "./bali-dewata/manifest";
import indiaMahal from "./india-mahal/manifest";
import indiaGulabi from "./india-gulabi/manifest";
import sageGarden from "./sage-garden/manifest";
import dustyRose from "./dusty-rose/manifest";
import dustyBlue from "./dusty-blue/manifest";
import melatiPutih from "./melati-putih/manifest";
import burgundy from "./burgundy/manifest";
import lavenderMist from "./lavender-mist/manifest";
import koranPagi from "./koran-pagi/manifest";
import piringanHitam from "./piringan-hitam/manifest";
import herbarium from "./herbarium/manifest";
import pasarMalam from "./pasar-malam/manifest";
import coretanKita from "./coretan-kita/manifest";
import satuGaris from "./satu-garis/manifest";
import danauAngsa from "./danau-angsa/manifest";
import malamTeratai from "./malam-teratai/manifest";
import rumahKaca from "./rumah-kaca/manifest";
import kotakCincin from "./kotak-cincin/manifest";
import amplopBeludru from "./amplop-beludru/manifest";
import amplopTaman from "./amplop-taman/manifest";
import tudungPengantin from "./tudung-pengantin/manifest";
import kipasSutra from "./kipas-sutra/manifest";
import gulunganSurat from "./gulungan-surat/manifest";
import tamanKertas from "./taman-kertas/manifest";
import tiraiBeludru from "./tirai-beludru/manifest";
import jendelaToskana from "./jendela-toskana/manifest";
import seribuLentera from "./seribu-lentera/manifest";
import kupuBiru from "./kupu-biru/manifest";
import berandaSakura from "./beranda-sakura/manifest";
import kabutPinus from "./kabut-pinus/manifest";
import amplopUkir from "./amplop-ukir/manifest";
import negeriRajut from "./negeri-rajut/manifest";
import kacaPatri from "./kaca-patri/manifest";
import tiketKereta from "./tiket-kereta/manifest";
import suratCinta from "./surat-cinta/manifest";
import albumPolaroid from "./album-polaroid/manifest";
import lengkungBoho from "./lengkung-boho/manifest";
import senjaPantai from "./senja-pantai/manifest";
import kebunTeh from "./kebun-teh/manifest";
import pasporCinta from "./paspor-cinta/manifest";
import sampulMajalah from "./sampul-majalah/manifest";
import kainSarung from "./kain-sarung/manifest";
import temanPesta from "./teman-pesta/manifest";
import tiupLilin from "./tiup-lilin/manifest";

/**
 * Daftar semua template. Menambah template baru:
 * 1. Buat folder src/templates/<id>/ berisi manifest.ts (dan tampilannya).
 * 2. Impor dan tambahkan ke daftar ini.
 * Editor, katalog, dan validasi otomatis mengikuti.
 */
export const TEMPLATES = [
  royalGold,
  solidEditorial,
  sundaneseElegance,
  betawiHeritage,
  javaneseKeraton,
  batakUlos,
  minangSongket,
  islamiZamrud,
  baliDewata,
  indiaMahal,
  indiaGulabi,
  sageGarden,
  dustyRose,
  dustyBlue,
  melatiPutih,
  burgundy,
  lavenderMist,
  suratCinta,
  koranPagi,
  piringanHitam,
  herbarium,
  tiketKereta,
  albumPolaroid,
  lengkungBoho,
  senjaPantai,
  kebunTeh,
  pasporCinta,
  sampulMajalah,
  kainSarung,
  tiupLilin,
  temanPesta,
  danauAngsa,
  malamTeratai,
  rumahKaca,
  kotakCincin,
  amplopBeludru,
  amplopTaman,
  tudungPengantin,
  kipasSutra,
  gulunganSurat,
  tamanKertas,
  tiraiBeludru,
  jendelaToskana,
  seribuLentera,
  kupuBiru,
  berandaSakura,
  kabutPinus,
  amplopUkir,
  coretanKita,
  satuGaris,
  negeriRajut,
  pasarMalam,
  kacaPatri,
] as const satisfies readonly TemplateManifest[];

/**
 * Tema lama yang sudah digabung ke tema lain (sekarang pilihan warna di royal-gold). Tidak ditawarkan lagi di
 * katalog, tapi tetap terdaftar karena masih dipakai undangan klien dan link demo yang sudah tersebar.
 */
const RETIRED = [floralLight, midnightDark] as const satisfies readonly TemplateManifest[];

export type TemplateId = (typeof TEMPLATES | typeof RETIRED)[number]["id"];

const byId = new Map<string, TemplateManifest>([...TEMPLATES, ...RETIRED].map((t) => [t.id, t]));

export function getManifest(id: string): TemplateManifest | undefined {
  return byId.get(id);
}

export function isTemplateId(id: string): id is TemplateId {
  return byId.has(id);
}

// Cegah id kembar atau key isian kembar saat ada yang menambah template.
for (const t of TEMPLATES) {
  const keys = t.fields.map((f) => f.key);
  if (new Set(keys).size !== keys.length) {
    throw new Error(`Template ${t.id} punya key isian yang kembar`);
  }
}
if (byId.size !== TEMPLATES.length + RETIRED.length) {
  throw new Error("Ada id template yang kembar di registry");
}
