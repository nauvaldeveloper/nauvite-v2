import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArchLines } from "@/components/brand/arch";
import { Logo } from "@/components/brand/logo";
import { Reveal } from "@/components/invitation/reveal";
import { IconCalendar, IconEnvelope, IconImage, IconPin, IconWhatsapp } from "@/components/invitation/icons";
import { Catalog } from "@/components/landing/catalog";
import { CostCalculator } from "@/components/landing/cost-calculator";
import { TryNames } from "@/components/landing/try-names";
import { SiteFooter } from "@/components/landing/footer";
import { LandingNav } from "@/components/landing/nav";
import { BUSINESS_LD, JsonLd } from "@/components/landing/json-ld";
import { Phone } from "@/components/landing/phone";
import s from "@/components/landing/landing.module.css";
import { getFullCatalog, getOtherCatalog } from "@/lib/demos";
import { getPrintDesigns, getPrintSettings } from "@/lib/print/public";
import { printImageUrl } from "@/lib/print/shared";
import { getPublicReviews, MIN_REVIEWS_SHOWN } from "@/lib/reviews/public";
import { demoHref, trialHref } from "@/lib/landing/links";
import { getSiteSettings, HEMAT_FILL_FEE, priceLabels, promoInfo, rupiah, waLink } from "@/lib/site";
import { Stars } from "@/components/reviews/review-form";

export const metadata: Metadata = {
  title: "Undangan Digital Pernikahan, Khitanan, dan Ulang Tahun | Nauvite",
  alternates: { canonical: "/" },
  description:
    "Undangan digital dan cetak untuk pernikahan, khitanan, dan ulang tahun. Ada nama tamu di sampul, RSVP, ucapan, amplop digital, dan musik. Bayar sekali, tamu tanpa batas.",
  openGraph: {
    title: "Nauvite | Undangan digital dan cetak",
    description: "Pilih tema, isi dari HP, dan lihat hasilnya gratis. Bayar kalau sudah cocok dan mau disebar.",
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630 }],
  },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Judul dan kalimat tiap tema di bagian Khitanan dan ulang tahun. */
const OTHER_COPY: Record<string, { title: string; text: string }> = {
  "kain-sarung": { title: "Khitanan", text: "Sampul kain sarung dan peci, lalu fotonya tampil di gerbang masjid." },
  "tiup-lilin": { title: "Ulang tahun", text: "Umurnya jadi lilin di atas kue. Tamu meniupnya, lalu undangan terbuka." },
  "teman-pesta": { title: "Ulang tahun kartun", text: "Kucing, dino, atau astronot melompat dari balik kue saat lilin ditiup." },
};

export default async function LandingPage() {
  const [site, reviews, prints, print] = await Promise.all([
    getSiteSettings(),
    getPublicReviews(),
    getPrintDesigns(),
    getPrintSettings(),
  ]);
  const labels = priceLabels(site);
  const promo = promoInfo(site);
  const printShots = [...prints.filter((p) => p.featured && p.orientation === "landscape"), ...prints].slice(0, 3);
  const others = getOtherCatalog().filter((t) => t.demos.length > 0);
  const weddings = getFullCatalog().filter((t) => t.occasion === "pernikahan");
  // Khitanan dan ulang tahun punya kartu sendiri tepat di bawah katalog.
  const catalog = [...weddings, ...others];
  const ready = catalog.filter((t) => t.demos.length > 0).length;
  const wa = (msg: string) => waLink(site.whatsapp, msg);
  const siteHost = (process.env.NEXT_PUBLIC_SITE_URL ?? "nauvite.id").replace(/^https?:\/\//, "");
  const waHello = wa(`Halo ${site.businessName}, saya mau tanya soal undangan digital.`);

  const faq: [string, ReactNode][] = [
    [
      "Bisa dicoba dulu sebelum bayar?",
      <>
        Bisa. <Link href="/daftar" className="font-semibold text-brass underline">Buat akun gratis</Link>, isi undangannya, dan lihat hasilnya
        sepuasnya tanpa batas waktu. Kalau sudah cocok, baru bayar dan kami aktifkan supaya bisa disebar ke tamu. Isinya tidak perlu diulang.
      </>,
    ],
    [
      "Bagaimana cara pesan dan bayar?",
      "Kalau undangannya sudah cocok, chat admin lewat WhatsApp untuk pembayaran. Setelah dikonfirmasi, undangan langsung aktif dan siap disebar. Tidak mau mengisi sendiri juga bisa: kirim datanya lewat WhatsApp, admin yang membuatkan.",
    ],
    [
      "Apakah tamu perlu memasang aplikasi?",
      "Tidak. Undangan dibuka langsung dari link di browser HP, seperti membuka halaman web biasa.",
    ],
    [
      "Bagaimana nama tamu bisa muncul di sampul?",
      "Dari dasbor, kalian ketik nama tamu dan link khusus untuknya jadi otomatis. Begitu dibuka, sampul menyapa tamu dengan namanya. Link bisa langsung dikirim lewat WhatsApp.",
    ],
    [
      "Apa beda paket Hemat, Basic, dan Premium?",
      "RSVP, ucapan, amplop digital, musik, dan nama tamu ada di semua paket. Hemat memakai tema tanpa foto, jadi tidak ada foto profil dan galeri. Basic memakai tema dengan foto. Premium memakai foto dan tema ilustrasi dengan animasi berlapis, seperti bunga yang bergoyang dan kelopak berjatuhan.",
    ],
    [
      "Bisa minta diisikan?",
      `Bisa. Kirim datanya lewat WhatsApp, kami yang mengisi. Gratis untuk paket Basic dan Premium. Untuk paket Hemat, tambah ${rupiah(HEMAT_FILL_FEE)}.`,
    ],
    ["Berapa banyak tamu yang bisa diundang?", "Tanpa batas. Bagikan link ke sebanyak mungkin keluarga dan kerabat tanpa biaya tambahan."],
    [
      "Bisakah isi undangan diubah setelah disebar?",
      "Bisa, kapan saja dari dasbor. Perubahan langsung tampil di link yang sama, jadi tamu tidak perlu dikirimi link baru.",
    ],
    [
      "Saya tidak punya foto khusus. Masih bisa?",
      "Bisa. Pilih paket Hemat. Tema Surat Cinta, Koran Pagi, Piringan Hitam, Herbarium, dan Tiket Kereta memang dibuat tanpa foto sama sekali, jadi tidak ada tempat yang terasa kosong. Beberapa tema lain juga punya pilihan sampul ilustrasi atau video bawaan.",
    ],
    [
      "Untuk acara apa saja?",
      <>
        <Link href="/undangan-digital/pernikahan" className="font-semibold text-brass underline">Pernikahan</Link>,{" "}
        <Link href="/undangan-digital/khitanan" className="font-semibold text-brass underline">khitanan</Link>, dan{" "}
        <Link href="/undangan-digital/ulang-tahun" className="font-semibold text-brass underline">ulang tahun</Link> sudah punya
        tema sendiri. Untuk acara lain, chat admin dulu supaya kami cek tema yang cocok.
      </>,
    ],
    ["Bisa pakai lagu sendiri?", "Bisa. Unggah file MP3 dari dasbor, lagu diputar saat tamu membuka undangan."],
    [
      "Bagaimana dengan data kehadiran tamu?",
      "Semua konfirmasi kehadiran dan ucapan masuk ke dasbor, lengkap dengan jumlah orang. Bisa diunduh sebagai file Excel untuk hitungan katering dan kursi.",
    ],
  ];

  return (
    <>
      <JsonLd data={BUSINESS_LD} />
      <LandingNav waHref={waHello} businessName={site.businessName} promo={promo} />

      <main>
        {/* ---------------- Hero ---------------- */}
        <section className={`${s.paper} relative overflow-hidden ${promo ? "pt-36 sm:pt-32" : "pt-28"}`}>
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
            <div className="text-center lg:text-left">
              <h1 className="text-balance font-display text-[42px] font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-[min(68px,10vh)]">
                Bikin undangan digital sendiri, coba dulu gratis.
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-ink/80 lg:mx-0">
                Pilih tema, isi nama dan foto dari HP, lalu lihat hasilnya. Bayar kalau sudah cocok dan mau disebar ke tamu.
                Untuk pernikahan, khitanan, dan ulang tahun.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link href={trialHref()} className="rounded-full bg-ink px-8 py-4 text-[16px] font-semibold text-[#f6f1e7] hover:bg-ink-2">
                  Coba gratis sekarang
                </Link>
                <a href="#tema" className="rounded-full border border-ink/25 bg-card px-7 py-4 text-[16px] font-semibold hover:border-ink/50">
                  Lihat {ready} tema
                </a>
              </div>
              <p className="mt-6 text-[15px] text-ink/75">
                Gratisnya tanpa batas waktu. Mengaktifkan undangan mulai{" "}
                {labels.normals.hemat ? <s className="text-muted">{labels.normals.hemat}</s> : null}{" "}
                <strong className="text-ink">{labels.prices.hemat}</strong>, bayar sekali.
              </p>
            </div>

            {/* Tiga HP untuk tiga jenis acara: khitanan, tudung pengantin yang tersingkap di tengah, dan ulang tahun */}
            <div className={s.fan}>
              <ArchLines draw className="absolute left-1/2 top-[-3%] h-[108%] -translate-x-1/2 sm:top-[-17%] sm:h-[128%]" />
              <Phone className={s.fanLeft}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/landing/kain-sarung-isi.webp" alt="Undangan khitanan tema Kain Sarung" />
              </Phone>
              <Phone className={s.fanRight}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/landing/tiup-lilin-sampul.webp" alt="Undangan ulang tahun tema Tiup Lilin" />
              </Phone>
              <Phone className={s.fanCenter}>
                <video
                  src="/landing/tudung-pengantin-demo.mp4"
                  poster="/landing/tudung-pengantin-sampul.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Rekaman undangan pernikahan tema Tudung Pengantin"
                />
              </Phone>
            </div>
          </div>

          {/* Cara kerja, langsung di bawah ajakan supaya alurnya jelas dari awal */}
          <div id="cara" className="relative scroll-mt-20 border-y border-line bg-card/70">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
              <h2 className="text-center font-display text-[28px] font-medium tracking-tight sm:text-[34px]">Cara kerjanya</h2>
              <ol className="mt-7 grid gap-6 sm:grid-cols-3 sm:gap-8">
                {[
                  { icon: <IconImage />, title: "Pilih tema", text: "Buka demonya, pilih yang paling cocok dengan acara kalian." },
                  { icon: <IconEnvelope />, title: "Isi dan lihat hasilnya", text: "Masukkan nama, jadwal, foto, dan lagu dari HP. Bagian ini gratis, ubah sesukanya." },
                  { icon: <IconWhatsapp />, title: "Bayar, lalu sebar", text: "Sudah cocok? Chat admin untuk mengaktifkan, lalu kirim link dengan nama setiap tamu." },
                ].map(({ icon, title, text }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-card text-xl text-brass" aria-hidden="true">
                      {icon}
                    </span>
                    <div>
                      <h3 className="font-display text-[21px] font-medium leading-tight">{title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-center text-[15px] text-ink/75">
                Tidak sempat mengisi sendiri?{" "}
                <a href={wa("Halo, saya mau dibuatkan undangan. Datanya saya kirim di sini ya.")} target="_blank" rel="noreferrer" className="font-semibold text-brass underline">
                  Kirim datanya lewat WhatsApp
                </a>
                , kami yang isikan.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- Katalog tema ---------------- */}
        <section id="tema" className="scroll-mt-20 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className={`${s.rv} mx-auto mb-10 max-w-2xl text-center`}>
              <h2 className="text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl">Pilih tema undangan</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">
                Ketuk tema untuk melihat isinya, lalu coba gratis dengan nama kalian sendiri.
              </p>
            </Reveal>
            <Catalog
              items={catalog}
              {...labels}
              whatsapp={site.whatsapp}
            />
          </div>
        </section>

        {/* ---------------- Khitanan dan ulang tahun ---------------- */}
        {others.length > 0 ? (
          <section id="acara-lain" className="scroll-mt-20 px-5 pb-16 sm:pb-24">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-7 text-center font-display text-[30px] font-medium tracking-tight sm:text-4xl">Juga untuk khitanan dan ulang tahun</h2>
              <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
                {others.map((t) => (
                  <Reveal
                    key={t.id}
                    className={`${s.rv} grid grid-cols-[1.45fr_1fr] gap-4 overflow-hidden rounded-3xl pl-6 pr-5 lg:grid-cols-1 lg:px-8`}
                    style={{ background: t.swatch.background, color: t.swatch.text }}
                  >
                    <div className="py-7 lg:pb-2 lg:pt-9 lg:text-center">
                      <h3 className="font-display text-[24px] font-medium leading-tight sm:text-[28px]">{OTHER_COPY[t.id]?.title ?? t.name}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed opacity-90">{OTHER_COPY[t.id]?.text ?? t.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2 text-[14px] font-semibold lg:justify-center">
                        <Link href={trialHref(t.demos[0].slug)} className="rounded-full px-5 py-2.5" style={{ background: t.swatch.text, color: t.swatch.background }}>
                          Coba gratis
                        </Link>
                        <a href={demoHref(t.demos[0].slug)} target="_blank" rel="noreferrer" className="rounded-full border border-current px-5 py-2.5">
                          Lihat demo
                        </a>
                      </div>
                    </div>
                    <div className="relative min-h-[230px] lg:h-[270px]">
                      <Phone className="absolute left-0 top-8 w-full lg:left-1/2 lg:top-5 lg:w-[190px] lg:-translate-x-1/2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.demos[0].cover} alt={`${t.name}, sampul`} loading="lazy" />
                      </Phone>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* ---------------- Coba dengan nama sendiri ---------------- */}
        <section id="coba" className={`${s.paper} scroll-mt-20 px-5 py-16 sm:py-24`}>
          <div className="mx-auto max-w-6xl">
            <TryNames
              items={[...catalog].filter((t) => t.demos.length > 0).sort((a, b) => Number(a.withPhoto) - Number(b.withPhoto))}
              whatsapp={site.whatsapp}
              siteUrl={process.env.NEXT_PUBLIC_SITE_URL ?? ""}
            />
          </div>
        </section>

        {/* ---------------- Fitur ---------------- */}
        <section id="fitur" className="scroll-mt-20 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className={`${s.rv} mx-auto mb-10 max-w-2xl text-center`}>
              <h2 className="text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Yang kalian dapat di setiap undangan
              </h2>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-3">
              <FeatureCard
                delay={0}
                title="Untuk tamu"
                text="Sampul menyapa tamu dengan namanya. Lokasi, jadwal, dan rekening ada di satu halaman."
              >
                <div className="rounded-2xl bg-[#1f3a2e] p-5 text-center text-[#f4efe6]">
                  <p className="text-[11px] uppercase tracking-[0.25em] opacity-80">Kepada Yth.</p>
                  <p className="mt-1 font-display text-2xl">Bapak Rudi Hartono</p>
                  <div className="mt-4 flex justify-center gap-2 text-[12px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4efe6] px-3 py-1.5 text-[#1f3a2e]">
                      <IconPin /> Lihat lokasi
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-3 py-1.5">
                      <IconCalendar /> Kalender
                    </span>
                  </div>
                </div>
              </FeatureCard>

              <FeatureCard
                delay={120}
                title="Untuk kalian berdua"
                text="Konfirmasi kehadiran dan ucapan masuk ke dasbor, lengkap dengan jumlah orang. Unduh sebagai Excel."
              >
                <div className="grid gap-2">
                  {[
                    ["Rudi", "Hadir, 2 orang", "bg-[#e3efe6] text-[#1d5a37]"],
                    ["Keluarga Pak Joko", "Hadir, 4 orang", "bg-[#e3efe6] text-[#1d5a37]"],
                    ["Siti", "Tidak hadir", "bg-[#f7dfdb] text-[#8f2a1f]"],
                  ].map(([n, st, c]) => (
                    <div key={n} className="flex items-center justify-between rounded-xl bg-white/80 px-3.5 py-2.5 text-[13px]">
                      <span className="font-semibold">{n}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${c}`}>{st}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center justify-between px-1 text-[12px] text-muted">
                    <span>6 orang akan hadir</span>
                    <span className="rounded-full bg-brass px-2.5 py-1 font-bold text-white">Unduh Excel</span>
                  </div>
                </div>
              </FeatureCard>

              <FeatureCard
                delay={240}
                title="Saat menyebar"
                text="Ketik nama tamu, link khusus jadi otomatis dan siap dikirim lewat WhatsApp. Tidak perlu edit link manual."
              >
                <div className="grid gap-2.5">
                  <div className="rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px]">Bapak Rudi Hartono</div>
                  <div className="truncate rounded-xl bg-[#f3eee5] px-3.5 py-2.5 font-mono text-[12px] text-ink/80">
                    {siteHost}/dimas-laras?to=Bapak+Rudi+Hartono
                  </div>
                  <div className="flex gap-2 text-[12px] font-semibold">
                    <span className="rounded-full border border-line bg-white px-3 py-1.5">Salin link</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f7a4d] px-3 py-1.5 text-white">
                      <IconWhatsapp /> Kirim lewat WhatsApp
                    </span>
                  </div>
                </div>
              </FeatureCard>
            </div>

            <Reveal className={`${s.rv} mt-10 rounded-3xl border border-line bg-card/80 p-6 sm:p-8`}>
              <p className="mb-5 text-[14px] font-semibold text-muted">Semua tema sudah termasuk</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] sm:grid-cols-4">
                {[
                  "Nama tamu di sampul",
                  "RSVP dan ucapan",
                  "Amplop digital",
                  "Musik latar",
                  "Galeri dan video",
                  "Peta dan hitung mundur",
                  "Editor dari HP",
                  "Ekspor daftar tamu",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true">
                      <path d="m5 10.5 3.2 3L15 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Harga ---------------- */}
        <section id="harga" className={`${s.paper} scroll-mt-20 px-5 py-16 sm:py-24`}>
          <div className="mx-auto max-w-6xl">
            <Reveal className={`${s.rv} mx-auto mb-12 max-w-2xl text-center`}>
              <h2 className="text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl">Coba gratis, bayar sekali saat cocok</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/75">
                Tidak ada biaya bulanan dan jumlah tamunya tanpa batas.
              </p>
              {promo ? (
                <p className="mt-5 inline-block rounded-2xl bg-ink px-5 py-3 text-[15px] font-semibold text-[#f3eee5]">
                  {promo.name}, semua paket turun harga <span className="text-[#f0cd7c]">sampai {promo.until}</span>
                </p>
              ) : null}
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-3">
              <PriceCard
                name="Hemat"
                price={labels.prices.hemat}
                normal={labels.normals.hemat}
                note="Tema tanpa foto"
                points={["Nama tamu di sampul, RSVP, ucapan, amplop digital, dan musik", "Tamu tanpa batas, isi bisa diubah kapan saja", "Tidak perlu foto", `Isi sendiri, atau kami isikan +${rupiah(HEMAT_FILL_FEE)}`]}
                order={wa("Halo, saya mau pesan undangan paket Hemat.")}
              />
              <PriceCard
                name="Basic"
                price={labels.prices.basic}
                normal={labels.normals.basic}
                note="Tema berfoto, juga khitanan dan ulang tahun"
                points={["Semua yang ada di Hemat", "Foto sampul, foto profil, dan galeri", "Bisa minta diisikan, gratis"]}
                order={wa("Halo, saya mau pesan undangan paket Basic.")}
              />
              <PriceCard
                highlight
                name="Premium"
                price={labels.prices.premium}
                normal={labels.normals.premium}
                note="Tema paling lengkap, dengan animasi berlapis"
                points={[
                  "Semua yang ada di Basic",
                  "Ilustrasi, bunga, dan ornamen yang bergerak",
                  "Pembukaan khusus, misalnya amplop, tudung, atau gerbang yang terbuka",
                  "Tema adat Sunda, Jawa, Betawi, Batak, Minang, Bali, dan India",
                ]}
                order={wa("Halo, saya mau pesan undangan paket Premium.")}
              />
            </div>
            <Reveal className={`${s.rv} mt-12`}>
              <h3 className="mb-5 text-center font-display text-[26px] font-medium tracking-tight sm:text-[32px]">Bandingkan dengan undangan cetak</h3>
              <CostCalculator basic={site.priceBasic} premium={site.pricePremium} />
              <p className="mx-auto mt-5 max-w-2xl text-center text-[15px] leading-relaxed text-ink/75">
                Banyak keluarga tetap mencetak sedikit untuk orang tua dan keluarga sepuh, lalu memakai Nauvite untuk tamu lainnya.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Undangan cetak ---------------- */}
        {prints.length ? (
          <section id="cetak" className="scroll-mt-20 px-5 py-16 sm:py-24">
            <Reveal className={`${s.rv} mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.1fr]`}>
              <div className="text-center lg:text-left">
                <h2 className="text-balance font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                  Butuh versi kertasnya juga?
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-muted lg:mx-0">
                  Untuk keluarga besar dan tamu yang lebih nyaman menerima undangan langsung. Ada {prints.length} desain,
                  dari yang hemat sampai foil emas dengan amplop, mulai {rupiah(Math.min(...prints.map((p) => p.price)))}/pcs (belum
                  termasuk plastik) dan minimal {print.minOrder} pcs. Bisa diberi QR code ke undangan digital kalian.
                </p>
                <Link
                  href="/cetak"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-[#f6f1e7] hover:bg-ink-2"
                >
                  Lihat katalog cetak
                </Link>
              </div>
              <Link href="/cetak" aria-label="Lihat katalog undangan cetak" className="relative mx-auto block h-[300px] w-full max-w-[520px] sm:h-[380px]">
                {printShots.map((p, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={p.id}
                    src={printImageUrl(p.images[0])}
                    alt=""
                    loading="lazy"
                    className="absolute w-[62%] shadow-[0_24px_40px_-22px_rgb(23_38_31/0.6)] transition-transform duration-500 hover:-translate-y-1"
                    style={
                      [
                        { left: "0%", top: "4%", rotate: "-6deg" },
                        { right: "0%", top: "12%", rotate: "5deg" },
                        { left: "19%", bottom: "2%", rotate: "-1deg" },
                      ][i]
                    }
                  />
                ))}
              </Link>
            </Reveal>
          </section>
        ) : null}

        {/* ---------------- Ulasan (tampil kalau sudah cukup ulasan sungguhan) ---------------- */}
        {reviews.length >= MIN_REVIEWS_SHOWN ? (
          <section id="ulasan" className="scroll-mt-20 px-5 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl">
              <Reveal className={`${s.rv} mx-auto mb-12 max-w-2xl text-center`}>
                <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-brass">Ulasan</p>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-5xl">Kata mereka yang sudah memakai</h2>
              </Reveal>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r, i) => (
                  <Reveal key={r.id} className={`${s.rv} flex flex-col rounded-3xl border border-line bg-card p-6`} style={d((i % 3) * 100)}>
                    <Stars value={r.rating} />
                    <p className="mt-4 flex-1 text-[16px] leading-relaxed">&ldquo;{r.message}&rdquo;</p>
                    <p className="mt-5 border-t border-line pt-4 font-display text-lg">{r.coupleName}</p>
                    {r.city ? <p className="text-[13px] text-muted">{r.city}</p> : null}
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* ---------------- Mitra ---------------- */}
        <section id="mitra" className="scroll-mt-20 px-5 pb-16 sm:pb-24">
          <Reveal className={`${s.rv} mx-auto flex max-w-6xl flex-col gap-7 rounded-[28px] bg-ink p-8 text-[#f3eee5] sm:p-12 lg:flex-row lg:items-center lg:justify-between`}>
            <div>
              <h2 className="font-display text-[30px] font-medium leading-tight tracking-tight sm:text-4xl">Punya usaha WO, EO, MUA, atau dekorasi?</h2>
              <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#c9d2cc]">
                Tambahkan undangan digital ke paket acara kalian dengan harga khusus mitra. Nama usaha kalian tampil di setiap undangan.
              </p>
            </div>
            <Link href="/mitra" className="shrink-0 self-start rounded-full bg-gold px-7 py-4 text-[15px] font-semibold text-ink hover:brightness-105 lg:self-center">
              Lihat program mitra
            </Link>
          </Reveal>
        </section>

        {/* ---------------- Tanya jawab ---------------- */}
        <section id="tanya" className={`${s.paper} scroll-mt-20 px-5 py-16 sm:py-24`}>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr]">
            <Reveal className={s.rv}>
              <h2 className="text-balance font-display text-4xl font-medium tracking-tight sm:text-5xl">Pertanyaan yang sering masuk</h2>
              <p className="mt-4 text-[16px] text-muted">Belum ketemu jawabannya? Admin siap membantu lewat WhatsApp.</p>
              <a
                href={waHello}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 bg-card px-5 py-3 text-[15px] font-semibold hover:border-ink/40"
              >
                <IconWhatsapp className="text-lg" /> Tanya admin
              </a>
            </Reveal>
            <div className="grid gap-3">
              {faq.map(([q, a]) => (
                <details key={q} className="group rounded-2xl border border-line bg-card/90 px-5 py-4 open:pb-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink/5 text-lg transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Ajakan terakhir ---------------- */}
        <section className="px-5 py-20 text-center sm:py-28">
          <Logo tone="gelap" size={64} wordmark={false} className="mb-8" />
          <Reveal className={s.rv}>
            <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
              Coba dulu, bayarnya nanti kalau cocok.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">
              Cukup nama, nomor WhatsApp, dan password. Undangannya langsung bisa diisi dari HP.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={trialHref()} className="rounded-full bg-ink px-8 py-4 text-[16px] font-semibold text-[#f6f1e7] hover:bg-ink-2">
                Coba gratis sekarang
              </Link>
              <a
                href={waHello}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-7 py-4 text-[16px] font-semibold hover:border-ink/50"
              >
                <IconWhatsapp className="text-lg" /> Tanya admin dulu
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter businessName={site.businessName} waHref={waHello} />
    </>
  );
}

function FeatureCard({ title, text, delay, children }: { title: string; text: string; delay: number; children: ReactNode }) {
  return (
    <Reveal className={`${s.rv} flex flex-col rounded-3xl border border-line bg-card/90 p-6`} style={d(delay)}>
      <div className="mb-6 min-h-[150px]">{children}</div>
      <h3 className="font-display text-2xl font-medium">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
    </Reveal>
  );
}

function PriceCard({
  name,
  price,
  normal,
  note,
  points,
  order,
  highlight,
}: {
  name: string;
  price: string;
  /** Harga normal saat promo, tampil dicoret. */
  normal?: string | null;
  note: string;
  points: string[];
  /** Link WhatsApp untuk langsung memesan. */
  order: string;
  highlight?: boolean;
}) {
  return (
    <Reveal
      className={`${s.rv} relative flex flex-col rounded-3xl p-7 sm:p-9 ${
        highlight ? "bg-ink text-[#f3eee5] shadow-[0_30px_60px_-30px_rgb(23_38_31/0.6)]" : "border border-line bg-card"
      }`}
    >
      {highlight ? (
        <span className="absolute right-6 top-6 rounded-full bg-brass px-3 py-1 text-[12px] font-bold text-white">Paling lengkap</span>
      ) : null}
      <p className={`text-[14px] font-semibold ${highlight ? "text-[#e9dcc3]" : "text-brass"}`}>{name}</p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3 font-display text-5xl font-medium tracking-tight">
        {price}
        {normal ? <s className={`text-2xl ${highlight ? "text-[#9aa79f]" : "text-muted"}`}>{normal}</s> : null}
      </p>
      <p className={`mt-2 text-[14px] ${highlight ? "text-[#c9d2cc]" : "text-muted"}`}>{note}</p>
      <ul className="mt-7 grid gap-3 text-[15px]">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <svg viewBox="0 0 20 20" className={`mt-0.5 size-5 shrink-0 ${highlight ? "text-[#e9dcc3]" : "text-brass"}`} aria-hidden="true">
              <path d="m5 10.5 3.2 3L15 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto grid gap-1 pt-8 text-center text-[15px] font-semibold">
        <Link href={trialHref()} className={`rounded-full py-3.5 ${highlight ? "bg-[#f3eee5] text-ink hover:bg-white" : "bg-ink text-[#f6f1e7] hover:bg-ink-2"}`}>
          Coba gratis
        </Link>
        <a href={order} target="_blank" rel="noreferrer" className={`py-2.5 hover:underline ${highlight ? "text-[#e9dcc3]" : "text-brass"}`}>
          Langsung pesan {name}
        </a>
      </div>
    </Reveal>
  );
}
