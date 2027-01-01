import Link from "next/link";

export default function PartnerCatalogNotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div className="max-w-sm">
        <h1 className="font-display text-3xl font-medium">Katalog tidak ditemukan</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink/75">Link ini salah ketik atau sudah diganti. Minta link terbaru ke wedding organizer kalian.</p>
        <Link href="/" className="mt-6 inline-block py-2 font-semibold text-brass hover:underline">Ke halaman Nauvite</Link>
      </div>
    </main>
  );
}
