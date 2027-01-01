import type { CatalogItem } from "@/lib/demos";

/**
 * Halaman per jenis undangan (/undangan-digital/<slug>). Tiap halaman menjawab satu pencarian di Google,
 * mis. "undangan khitanan digital". Isinya harus benar-benar membantu, bukan deretan kata kunci.
 * Menambah halaman: tambahkan satu isi di sini. Peta situs dan tautan di footer ikut sendiri.
 */
export type OccasionPage = {
  slug: string;
  /** Judul di hasil Google, usahakan di bawah 60 huruf. */
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Tema yang tampil di halaman ini. */
  match: (t: CatalogItem) => boolean;
  /** Jumlah tema yang ditampilkan, sisanya lewat tombol ke katalog. */
  limit?: number;
  themesTitle: string;
  /** Tema yang dipakai tombol "Coba gratis". */
  trial: string;
  points: { title: string; text: string }[];
  samplesTitle: string;
  samplesNote: string;
  samples: { title: string; text: string }[];
  faq: { q: string; a: string }[];
};

export const OCCASION_PAGES: OccasionPage[] = [
  {
    slug: "pernikahan",
    title: "Undangan Pernikahan Digital dengan Nama Tamu | Nauvite",
    description:
      "Buat undangan pernikahan digital dengan nama tamu di sampul, RSVP, galeri foto, peta lokasi, dan amplop digital. Ada tema tanpa foto, adat, dan ilustrasi. Bayar sekali.",
    h1: "Undangan pernikahan digital",
    intro:
      "Undangan nikah berbentuk halaman web. Tamu membukanya dari link WhatsApp tanpa memasang aplikasi, dan sampulnya sudah menyapa dengan nama mereka.",
    match: (t) => t.occasion === "pernikahan",
    limit: 12,
    themesTitle: "Tema undangan pernikahan",
    trial: "contoh-satu-garis",
    points: [
      { title: "Akad dan resepsi di satu link", text: "Tulis beberapa acara sekaligus, lengkap dengan jam, tempat, dan tombol ke Google Maps. Tamu bisa menyimpannya ke kalender HP." },
      { title: "Tahu berapa yang datang", text: "Konfirmasi kehadiran masuk ke dasbor bersama jumlah orangnya. Unduh sebagai Excel untuk hitungan katering dan kursi." },
      { title: "Amplop digital", text: "Nomor rekening tinggal disalin, atau tampilkan QRIS. Di banyak tema, alamat kirim kado juga bisa dipasang." },
      { title: "Cerita dan foto kalian", text: "Isi kisah perjalanan, galeri foto, dan lagu pilihan sendiri. Kalau tidak mau memasang foto, ada tema yang memang dibuat tanpa foto." },
    ],
    samplesTitle: "Contoh kata-kata undangan pernikahan untuk WhatsApp",
    samplesNote: "Salin, ganti bagian dalam kurung siku, lalu tempel link undangannya di bawah.",
    samples: [
      {
        title: "Islami",
        text: "Assalamu'alaikum warahmatullahi wabarakatuh.\n\nDengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i [nama tamu] untuk hadir di acara pernikahan kami:\n\n[Nama pria] & [Nama wanita]\n[Hari, tanggal]\n\nWaktu, lokasi, dan konfirmasi kehadiran ada di link berikut:\n[link undangan]\n\nMerupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum warahmatullahi wabarakatuh.",
      },
      {
        title: "Resmi",
        text: "Kepada Yth. Bapak/Ibu/Saudara/i [nama tamu],\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Anda untuk hadir di hari pernikahan kami, [Nama pria] dan [Nama wanita], pada [hari, tanggal].\n\nUndangan lengkapnya dapat dibuka di sini:\n[link undangan]\n\nMohon maaf undangan ini kami sampaikan melalui pesan. Kehadiran dan doa Anda sangat berarti bagi kami.",
      },
      {
        title: "Santai, untuk teman",
        text: "Hai [nama tamu]! Akhirnya kami sampai juga di hari ini.\n\n[Nama pria] dan [Nama wanita] mau menikah tanggal [tanggal], dan kami ingin kamu ada di sana. Jam dan tempatnya ada di undangan ini:\n[link undangan]\n\nJangan lupa isi konfirmasi kehadirannya ya, biar kursinya kami siapkan.",
      },
    ],
    faq: [
      { q: "Berapa lama undangan pernikahan digital dibuat?", a: "Tergantung kelengkapan datanya. Kalian bisa mengisi sendiri dari HP hari itu juga, atau kirim datanya lewat WhatsApp supaya kami yang mengisi." },
      { q: "Apakah undangan digital sopan untuk orang tua?", a: "Sopan, asalkan dikirim satu per satu dengan nama yang benar dan kalimat pengantar. Banyak pasangan tetap mencetak sedikit undangan untuk keluarga sepuh, lalu mengirim versi digital ke tamu lain." },
      { q: "Bisa membuat undangan nikah tanpa foto?", a: "Bisa. Paket Hemat berisi tema yang memang dirancang tanpa foto, misalnya Surat Cinta, Koran Pagi, dan Tiket Kereta." },
      { q: "Apakah isinya masih bisa diubah setelah disebar?", a: "Bisa, kapan saja dari dasbor. Link-nya tetap sama, jadi tamu tidak perlu dikirimi ulang." },
    ],
  },
  {
    slug: "khitanan",
    title: "Undangan Khitanan Digital untuk Tasyakuran Sunatan | Nauvite",
    description:
      "Undangan khitanan digital dengan foto anak, salam Islami, jadwal tasyakuran, peta lokasi, dan amplop digital. Lengkap dengan contoh kata-kata undangan sunatan untuk WhatsApp.",
    h1: "Undangan khitanan digital",
    intro:
      "Undangan tasyakuran khitan yang dikirim lewat WhatsApp. Isinya cukup nama anak, nama orang tua, jadwal, dan lokasi. Sisanya sudah disiapkan temanya.",
    match: (t) => t.occasion === "khitanan",
    themesTitle: "Tema undangan khitanan",
    trial: "contoh-kain-sarung",
    points: [
      { title: "Nama acaranya bisa diganti", text: "Tasyakuran Khitan, Walimatul Khitan, atau Syukuran Sunatan. Tulis sesuai kebiasaan keluarga, tulisannya muncul di label sampul." },
      { title: "Pengajian dan hiburan", text: "Pisahkan jadwal khitan, pengajian, dan resepsi. Hiburan seperti hadrah atau organ tunggal bisa dicantumkan di tiap acara." },
      { title: "Nama tamu di sampul", text: "Setiap tetangga dan kerabat mendapat link dengan namanya sendiri, jadi terasa diundang langsung." },
      { title: "Amplop untuk anak", text: "Pasang nomor rekening orang tua, QRIS, atau alamat untuk mengirim kado." },
    ],
    samplesTitle: "Contoh kata-kata undangan khitanan untuk WhatsApp",
    samplesNote: "Salin, ganti bagian dalam kurung siku, lalu tempel link undangannya di bawah.",
    samples: [
      {
        title: "Islami",
        text: "Assalamu'alaikum warahmatullahi wabarakatuh.\n\nDengan memohon rahmat Allah SWT, kami bermaksud mengadakan tasyakuran khitanan putra kami, [nama anak], pada:\n\n[Hari, tanggal]\n[Jam]\n[Tempat]\n\nKami mengharapkan kehadiran Bapak/Ibu/Saudara/i [nama tamu] beserta doa untuk putra kami. Undangan lengkapnya ada di sini:\n[link undangan]\n\nWassalamu'alaikum warahmatullahi wabarakatuh.\n\nKami yang berbahagia,\n[Nama ayah] & [Nama ibu]",
      },
      {
        title: "Singkat, untuk tetangga",
        text: "Assalamu'alaikum, Bapak/Ibu [nama tamu].\n\nInsya Allah [hari, tanggal] kami mengadakan syukuran sunatan [nama anak] di rumah, mulai jam [jam]. Mohon kehadiran dan doanya ya.\n\nDenah rumah dan jadwalnya ada di undangan ini:\n[link undangan]\n\nTerima kasih.",
      },
      {
        title: "Santai, untuk teman dan keluarga",
        text: "Halo [nama tamu]!\n\n[Nama anak] sudah berani disunat, jadi kami mau syukuran kecil-kecilan tanggal [tanggal]. Datang ya, sekalian kumpul.\n\nJam dan lokasinya ada di sini:\n[link undangan]",
      },
    ],
    faq: [
      { q: "Data apa saja yang perlu disiapkan?", a: "Nama lengkap dan nama panggilan anak, nama ayah dan ibu, tanggal, jam, alamat, dan link Google Maps. Foto anak, lagu, dan nomor rekening boleh menyusul." },
      { q: "Bisa untuk dua anak yang dikhitan bersama?", a: "Isian temanya dirancang untuk satu nama. Untuk kakak beradik, chat admin dulu supaya kami lihat cara penulisan yang paling rapi." },
      { q: "Apakah harus pakai foto anak?", a: "Tidak harus. Kalau tidak ada foto, bagian fotonya menyesuaikan dan undangan tetap terlihat rapi." },
      { q: "Apa bedanya undangan khitanan dan sunatan?", a: "Acaranya sama. Khitanan atau walimatul khitan terdengar lebih resmi, sedangkan sunatan lebih akrab dipakai sehari-hari." },
    ],
  },
  {
    slug: "ulang-tahun",
    title: "Undangan Ulang Tahun Digital untuk Anak dan Dewasa | Nauvite",
    description:
      "Undangan ulang tahun digital yang dibuka dengan meniup lilin. Ada tema kartun untuk anak dan tema gelap keemasan untuk dewasa, lengkap dengan RSVP dan peta lokasi.",
    h1: "Undangan ulang tahun digital",
    intro:
      "Tamu meniup lilin di layar HP, konfeti turun, lalu undangannya terbuka. Ada tema kartun untuk anak dan tema gelap keemasan untuk remaja sampai dewasa.",
    match: (t) => t.occasion === "ulang-tahun",
    themesTitle: "Tema undangan ulang tahun",
    trial: "contoh-tiup-lilin",
    points: [
      { title: "Umurnya jadi lilin", text: "Ketik angkanya, lilin di atas kue ikut berubah. Cocok dari ulang tahun pertama sampai yang ke-50." },
      { title: "Pilih teman pestanya", text: "Di tema Teman Pesta ada kucing, dino, beruang astronot, unicorn, dan kelelawar. Latar dan warnanya ikut menyesuaikan." },
      { title: "Siapa saja yang ikut", text: "Orang tua teman-temannya tinggal menekan hadir. Jumlahnya langsung terlihat, jadi goodie bag tidak kurang." },
      { title: "Tema baju dan lokasi", text: "Cantumkan dress code, jam mulai, dan peta ke tempat pesta di satu halaman." },
    ],
    samplesTitle: "Contoh kata-kata undangan ulang tahun untuk WhatsApp",
    samplesNote: "Salin, ganti bagian dalam kurung siku, lalu tempel link undangannya di bawah.",
    samples: [
      {
        title: "Ulang tahun anak",
        text: "Halo [nama tamu]!\n\nAku [nama anak], sebentar lagi umurku [umur] tahun. Datang ke pestaku ya!\n\n[Hari, tanggal]\n[Jam]\n[Tempat]\n\nBuka undangannya di sini, jangan lupa tiup lilinnya:\n[link undangan]",
      },
      {
        title: "Dari orang tua",
        text: "Halo Ayah Bunda [nama tamu],\n\nKami mengundang si kecil untuk merayakan ulang tahun ke-[umur] [nama anak] pada [hari, tanggal] jam [jam] di [tempat].\n\nDetail acara dan konfirmasi kehadiran ada di sini:\n[link undangan]\n\nTerima kasih, kami tunggu kedatangannya.",
      },
      {
        title: "Remaja dan dewasa",
        text: "Hai [nama tamu],\n\n[Nama] bertambah umur tanggal [tanggal], dan mau merayakannya bareng orang-orang terdekat. Kamu salah satunya.\n\nTempat, jam, dan dress code ada di undangan ini:\n[link undangan]\n\nKabari ya kalau bisa datang.",
      },
    ],
    faq: [
      { q: "Bisa untuk ulang tahun pertama?", a: "Bisa. Isi umurnya dengan angka 1, lilin di kuenya ikut menjadi angka 1." },
      { q: "Ada karakter kartun yang terkenal?", a: "Karakter di tema kami digambar sendiri, karena karakter terkenal punya pemilik hak cipta. Pilihannya ada kucing, dino, beruang astronot, unicorn, dan kelelawar." },
      { q: "Bisa untuk sweet seventeen atau ulang tahun orang tua?", a: "Bisa. Pilih tema Tiup Lilin warna Malam yang gelap keemasan, lalu sesuaikan kalimat pembukanya." },
      { q: "Apakah tamu harus memasang aplikasi?", a: "Tidak. Undangan dibuka langsung di browser HP dari link WhatsApp." },
    ],
  },
  {
    slug: "adat",
    title: "Undangan Digital Adat Jawa, Sunda, Minang, Batak, Bali | Nauvite",
    description:
      "Undangan pernikahan digital adat Jawa, Sunda, Minang, Batak, Betawi, dan Bali, juga tema Islami dan India. Lengkap dengan pemandangan, ornamen, dan label bahasa daerahnya.",
    h1: "Undangan digital adat Nusantara",
    intro:
      "Undangan pernikahan dengan pemandangan, rumah adat, dan ornamen dari daerah kalian. Pintunya terbuka saat undangan dibuka, lalu pemandangannya bergerak pelan.",
    match: (t) => t.category === "adat",
    themesTitle: "Pilih adat kalian",
    trial: "contoh-javanese-keraton",
    points: [
      { title: "Pembuka khas daerah", text: "Gebyok ukir untuk Jawa, Buka Palang Pintu untuk Betawi, pintu kori berukir emas untuk Bali. Tiap adat punya pembukanya sendiri." },
      { title: "Label berbahasa daerah", text: "Judul bagian di beberapa tema memakai bahasa daerah, misalnya bahasa Jawa, Minang, dan Batak Toba." },
      { title: "Foto atau pengantin bergambar", text: "Sampul dan bagian mempelai bisa memakai foto kalian. Di sebagian besar tema adat, bisa juga memakai ilustrasi pengantin berbusana adat yang bergerak." },
      { title: "Dua adat dalam satu pernikahan", text: "Pilih satu adat untuk tampilannya, lalu cantumkan prosesi dari kedua keluarga di susunan acara." },
    ],
    samplesTitle: "Contoh pembuka undangan adat untuk WhatsApp",
    samplesNote: "Salin, ganti bagian dalam kurung siku. Untuk bahasa daerah, minta keluarga yang fasih membacanya lagi sebelum disebar.",
    samples: [
      {
        title: "Jawa",
        text: "Kulanuwun, Bapak/Ibu [nama tamu].\n\nKanthi nyuwun pangestunipun Gusti, kula sekaliyan badhe ngawontenaken pahargyan palakrama:\n\n[Nama pria] kaliyan [Nama wanita]\n[Dinten, tanggal]\n\nUndangan jangkepipun wonten ing mriki:\n[link undangan]\n\nMugi Bapak/Ibu kersa rawuh saha paring donga pangestu. Matur nuwun.",
      },
      {
        title: "Sunda",
        text: "Sampurasun, Bapa/Ibu [nama tamu].\n\nKu asmaning Allah, simkuring sakulawarga ngahaturanan Bapa/Ibu sangkan sumping dina acara pernikahan:\n\n[Nama pria] sareng [Nama wanita]\n[Dinten, tanggal]\n\nUndangan lengkepna aya di dieu:\n[link undangan]\n\nHatur nuhun kana kasumpingan sareng pidu'ana.",
      },
      {
        title: "Umum",
        text: "Kepada Yth. Bapak/Ibu [nama tamu],\n\nDengan hormat, kami mengundang Bapak/Ibu untuk hadir di pernikahan adat [nama adat] kami:\n\n[Nama pria] & [Nama wanita]\n[Hari, tanggal]\n\nSusunan acara dan lokasinya ada di undangan berikut:\n[link undangan]\n\nKehadiran dan doa restu Bapak/Ibu melengkapi kebahagiaan kami.",
      },
    ],
    faq: [
      { q: "Adat apa saja yang sudah ada?", a: "Jawa, Sunda, Betawi, Batak Toba, Minang, dan Bali. Ada juga tema Islami dan dua tema bernuansa India." },
      { q: "Adat saya belum ada, bagaimana?", a: "Chat admin dan ceritakan acaranya. Sementara itu, banyak tema lain yang netral dan tetap cocok, misalnya tema bunga atau Satu Garis." },
      { q: "Apakah tema adat harus memakai foto?", a: "Tidak. Di sebagian besar tema adat kalian bisa memilih ilustrasi pengantin sebagai pengganti foto di sampul dan di bagian mempelai." },
      { q: "Bisa tanpa salam keagamaan?", a: "Bisa. Salam pembuka dan kalimatnya diatur dari editor, jadi menyesuaikan keluarga kalian." },
    ],
  },
];

export const getOccasionPage = (slug: string) => OCCASION_PAGES.find((p) => p.slug === slug);
