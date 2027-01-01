import { CopyButton } from "@/components/invitation/copy-button";
import { IconWhatsapp } from "@/components/invitation/icons";
import { SITE_URL } from "@/lib/site-url";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";

/** Link katalog milik mitra, siap dikirim ke calon klien. Tidak tampil kalau mitra belum punya halamannya. */
export async function CatalogCard() {
  const user = await requireUser("/mitra/dasbor");
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("catalog_slug, business_name").eq("id", user.id).maybeSingle();
  if (!data?.catalog_slug) return null;

  const url = `${SITE_URL}/katalog/${data.catalog_slug}`;
  const text = `Halo Kak, ini pilihan undangan digital dari ${data.business_name}. Buka contohnya, tandai yang disukai, lalu kirim pilihannya ke kami ya.\n\n${url}`;
  const button = "rounded-full px-5 py-3 text-[15px] font-semibold";
  return (
    <section className="mb-8 grid items-center gap-5 overflow-hidden rounded-3xl bg-ink p-6 text-[#f3eee5] sm:p-8 lg:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        <h2 className="font-display text-[26px] font-medium leading-tight">Katalog untuk calon klien</h2>
        <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-[#c9d2cc]">
          Kirim satu link ini. Klien memilih temanya sendiri, lalu pilihannya masuk ke WhatsApp kamu. Harga tidak ditampilkan.
        </p>
        <a href={url} target="_blank" rel="noreferrer" className="mt-3 block break-all text-[15px] font-semibold text-gold hover:underline">
          {url.replace(/^https?:\/\//, "")}
        </a>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={`${button} inline-flex items-center gap-2 bg-gold text-ink hover:brightness-105`}>
          <IconWhatsapp className="text-[19px]" /> Kirim ke klien
        </a>
        <CopyButton value={url} label="Salin link" className={`${button} border border-white/30 hover:border-white/60`} />
      </div>
    </section>
  );
}
