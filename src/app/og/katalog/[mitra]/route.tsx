import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { mediaUrl } from "@/lib/invitation/format";
import { getPartnerCatalog } from "@/lib/partner/catalog";

/** Logo mitra tersimpan sebagai WebP, sedangkan pembuat gambar ini hanya membaca PNG dan JPG. */
async function logoPng(path: string | null) {
  const url = mediaUrl(path);
  if (!url) return null;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const png = await sharp(Buffer.from(await res.arrayBuffer())).resize(480, 480, { fit: "cover" }).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null; // tanpa logo, huruf depan nama mitra yang tampil
  }
}

/** Gambar preview WhatsApp untuk link katalog mitra: logo dan nama mitra di samping tiga sampul tema. */
export async function GET(_req: Request, { params }: { params: Promise<{ mitra: string }> }) {
  const { mitra } = await params;
  const partner = await getPartnerCatalog(mitra);
  if (!partner) return new Response("Tidak ditemukan", { status: 404 });

  const [font, background, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Fraunces-Medium.ttf")),
    readFile(join(process.cwd(), "assets/og-katalog.jpg")),
    logoPng(partner.logo),
  ]);
  const long = partner.name.length > 14;

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Fraunces", color: "#f3eee5" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${background.toString("base64")}`} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 600, paddingLeft: 70 }}>
          <div style={{ display: "flex", width: 244, height: 244, borderRadius: 122, border: "3px solid #c99c34", padding: 7 }}>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} width={224} height={224} alt="" style={{ borderRadius: 112 }} />
            ) : (
              <div style={{ display: "flex", width: 224, height: 224, borderRadius: 112, background: "#fffcf6", color: "#17261f", alignItems: "center", justifyContent: "center", fontSize: 110 }}>
                {partner.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div style={{ fontSize: long ? 50 : 66, lineHeight: 1.08, marginTop: 26 }}>{partner.name}</div>
          <div style={{ fontSize: 34, lineHeight: 1.3, marginTop: 12, color: "#e3c67c" }}>Pilihan undangan digital</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Fraunces", data: font, weight: 500, style: "normal" }],
    },
  );
  // PNG-nya sekitar 700 KB, terlalu besar untuk preview WhatsApp.
  const jpg = await sharp(Buffer.from(await image.arrayBuffer())).jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600, s-maxage=3600" },
  });
}
