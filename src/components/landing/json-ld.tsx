import { SITE_URL } from "@/lib/site-url";

/** Data terstruktur (schema.org) supaya mesin pencari paham isi halaman. Tidak tampil di layar. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const BUSINESS_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#usaha`,
      name: "Nauvite",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/ikon-512.png`,
      description: "Undangan digital dan cetak untuk pernikahan, khitanan, dan ulang tahun.",
      sameAs: ["https://www.instagram.com/nauvite.my.id/"],
    },
    { "@type": "WebSite", name: "Nauvite", url: SITE_URL, inLanguage: "id", publisher: { "@id": `${SITE_URL}/#usaha` } },
  ],
};

/** Jejak halaman: Beranda, lalu halaman di bawahnya. */
export function breadcrumbLd(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Beranda", "/"], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE_URL + path,
    })),
  };
}
