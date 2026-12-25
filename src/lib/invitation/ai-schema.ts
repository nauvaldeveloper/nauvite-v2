import { z } from "zod";

/**
 * Bentuk data hasil baca chat klien ("Isi dari chat klien" di editor).
 * Dipakai dua jalur:
 * - Project Claude milik admin (aplikasi Claude, pakai langganan): admin menempel chat
 *   klien di sana, Claude membalas JSON sesuai PROJECT_INSTRUCTIONS, admin menempelnya di editor.
 * - Claude API (ai-fill.ts), kalau ANTHROPIC_API_KEY dipasang: chat mentah dibaca langsung.
 */

const person = z.object({
  name: z.string().describe("Nama panggilan"),
  fullname: z.string().describe("Nama lengkap, boleh dengan gelar"),
  parentPrefix: z.string().describe('Mis. "Putra pertama dari", "Putri kedua dari". Kosong kalau tidak disebut.'),
  father: z.string().describe('Nama ayah dengan sapaan, mis. "Bapak Ahmad Fauzi". Kosong kalau tidak ada.'),
  mother: z.string().describe('Nama ibu dengan sapaan, mis. "Ibu Siti Aminah". Kosong kalau tidak ada.'),
  socialKind: z.enum(["instagram", "tiktok", "whatsapp"]),
  socialHandle: z.string().describe("Nama akun tanpa @, atau nomor WA. Kosong kalau tidak ada."),
});

/** Skema ketat untuk Claude API: semua field wajib ada. */
export const fillSchema = z.object({
  couple: z.object({ groom: person, bride: person }),
  events: z.array(
    z.object({
      title: z.string().describe('Mis. "Akad Nikah", "Resepsi"'),
      date: z.string().describe("Format YYYY-MM-DD. Kosong kalau tanggal tidak bisa dipastikan."),
      startTime: z.string().describe('Jam mulai format 24 jam "HH:MM". Kosong kalau tidak ada.'),
      endTime: z.string().describe('Jam selesai "HH:MM", atau "Selesai". Kosong kalau tidak ada.'),
      location: z.string().describe("Nama tempat"),
      address: z.string().describe("Alamat lengkap"),
      mapsUrl: z.string().describe("Link Google Maps persis seperti ditulis klien. Kosong kalau tidak ada."),
      entertainment: z.string().describe("Hiburan, kalau disebut"),
      dressCode: z.string().describe("Dress code atau warna pakaian tamu, kalau disebut"),
    }),
  ),
  stories: z.array(
    z.object({
      title: z.string(),
      date: z.string().describe('Waktu bebas, mis. "Agustus 2021"'),
      description: z.string(),
    }),
  ),
  gifts: z.array(
    z.object({
      bank: z.string().describe('Nama bank/dompet digital, mis. "BCA", "DANA"'),
      accountNumber: z.string().describe("Nomor rekening/HP, hanya angka"),
      accountName: z.string().describe("Atas nama"),
    }),
  ),
  quotes: z.string().describe("Kutipan/ayat pilihan klien. Kosong kalau klien tidak menulis sendiri."),
  quotesSource: z.string().describe('Sumber kutipan, mis. "QS. Ar-Rum: 21"'),
  youtubeUrl: z.string(),
  themeRequest: z.string().describe("Tema yang diminta klien, apa adanya. Kosong kalau tidak ada."),
  musicRequest: z.string().describe("Lagu yang diminta klien, apa adanya. Kosong kalau tidak ada."),
  guestNames: z.array(z.string()).describe("Daftar nama tamu kalau klien menyertakannya"),
  notes: z
    .array(z.string())
    .describe("Hal yang perlu dicek admin: data kurang, ragu-ragu, atau tidak ada tempatnya di form. Bahasa Indonesia, singkat."),
});

export type AiFill = z.infer<typeof fillSchema>;

// Versi longgar untuk JSON yang ditempel admin: field yang hilang atau salah bentuk
// diganti kosong, supaya balasan Claude yang sedikit berbeda tetap bisa dipakai.
// Bukan z.coerce.string(): itu mengubah field yang hilang menjadi teks "undefined".
const s = z
  .union([z.string(), z.number()])
  .optional()
  .catch(undefined)
  .transform((v) => (v == null ? "" : String(v).trim()));
const list = <T extends z.ZodType>(item: T) =>
  z
    .array(z.unknown())
    .catch([])
    .transform((items) => items.flatMap((i) => {
      const r = item.safeParse(i);
      return r.success ? [r.data as z.output<T>] : [];
    }));
const loosePerson = z
  .object({
    name: s,
    fullname: s,
    parentPrefix: s,
    father: s,
    mother: s,
    socialKind: z.enum(["instagram", "tiktok", "whatsapp"]).catch("instagram"),
    socialHandle: s,
  })
  .catch({ name: "", fullname: "", parentPrefix: "", father: "", mother: "", socialKind: "instagram", socialHandle: "" });
const looseSchema = z.object({
  couple: z.object({ groom: loosePerson, bride: loosePerson }).catch({ groom: loosePerson.parse({}), bride: loosePerson.parse({}) }),
  events: list(
    z.object({ title: s, date: s, startTime: s, endTime: s, location: s, address: s, mapsUrl: s, entertainment: s, dressCode: s }),
  ),
  stories: list(z.object({ title: s, date: s, description: s })),
  gifts: list(z.object({ bank: s, accountNumber: s, accountName: s })),
  quotes: s,
  quotesSource: s,
  youtubeUrl: s,
  themeRequest: s,
  musicRequest: s,
  guestNames: list(z.string()),
  notes: list(z.string()),
});

/**
 * Baca JSON yang ditempel admin (boleh masih dibungkus ```json ... ``` atau ada teks
 * sebelum/sesudahnya). null kalau tidak ada JSON yang bisa dipakai.
 */
export function parseFillJson(text: string): AiFill | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const raw: unknown = JSON.parse(text.slice(start, end + 1));
    if (!raw || typeof raw !== "object" || !("couple" in raw || "events" in raw)) return null;
    const r = looseSchema.safeParse(raw);
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}

/** Aturan membaca chat, sama untuk Project Claude dan Claude API. */
export const READ_RULES = `Klien biasanya membalas format isian kami (Tema, Mempelai Pria, Mempelai Wanita, Acara, Foto, Kisah Cinta, Amplop Digital, Lainnya), tapi bisa juga menulis bebas, salah ketik, atau mencampur urutan.

Aturan:
- Salin data apa adanya. Jangan mengarang nama, tanggal, alamat, atau nomor yang tidak ada di chat.
- Rapikan huruf kapital nama orang dan tempat, tapi jangan mengubah ejaannya.
- Tanggal: ubah ke YYYY-MM-DD. Kalau tahun tidak ditulis, pakai tanggal terdekat setelah hari ini dan catat di notes. Kalau hari dan tanggal bertentangan (mis. ditulis "Sabtu" padahal tanggal itu bukan Sabtu), pakai tanggalnya dan catat di notes.
- Jam: format 24 jam "HH:MM". "Pukul 8 pagi" jadi "08:00", "jam 1 siang" jadi "13:00". "s.d. selesai" jadi endTime "Selesai".
- Orang tua: pakai sapaan "Bapak" dan "Ibu" (ganti singkatan seperti "Bpk." atau "Bp."). Kalau almarhum/almarhumah ditulis, pertahankan (mis. "Bapak (Alm.) Ahmad").
- parentPrefix: ditulis lengkap dengan kata, mis. "Putra pertama dari", "Putri bungsu dari". Kalau urutan anak tidak disebut, pakai "Putra dari" atau "Putri dari".
- socialKind: "instagram", "tiktok", atau "whatsapp". socialHandle tanpa @.
- Nomor rekening dan nomor HP: hanya angka.
- Bagian foto dan file tidak bisa dibaca dari teks; abaikan, jangan dicatat di notes.
- Field yang tidak disebut klien diisi string kosong, array kosong untuk daftar.
- notes hanya untuk hal yang benar-benar perlu dicek admin. Jangan menulis notes untuk field opsional yang memang dikosongkan.`;

const EXAMPLE = {
  couple: {
    groom: { name: "", fullname: "", parentPrefix: "", father: "", mother: "", socialKind: "instagram", socialHandle: "" },
    bride: { name: "", fullname: "", parentPrefix: "", father: "", mother: "", socialKind: "instagram", socialHandle: "" },
  },
  events: [{ title: "", date: "YYYY-MM-DD", startTime: "HH:MM", endTime: "HH:MM atau Selesai", location: "", address: "", mapsUrl: "", entertainment: "", dressCode: "" }],
  stories: [{ title: "", date: "", description: "" }],
  gifts: [{ bank: "", accountNumber: "", accountName: "" }],
  quotes: "",
  quotesSource: "",
  youtubeUrl: "",
  themeRequest: "",
  musicRequest: "",
  guestNames: [],
  notes: [],
};

/** Teks untuk "Project instructions" di aplikasi Claude. */
export const PROJECT_INSTRUCTIONS = `Kamu membantu admin Nauvite (undangan pernikahan digital) memindahkan data dari chat WhatsApp klien ke form editor undangan.

Setiap kali admin menempel chat klien, balas HANYA dengan satu blok kode \`\`\`json berisi data undangan, tanpa penjelasan sebelum atau sesudahnya. Bentuknya persis seperti ini (semua key wajib ada):

\`\`\`json
${JSON.stringify(EXAMPLE, null, 2)}
\`\`\`

Untuk menentukan tahun yang tidak ditulis, anggap hari ini adalah tanggal saat percakapan berlangsung.

${READ_RULES}`;
