import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

/**
 * Halaman publik boleh dibaca mesin pencari. Undangan klien sengaja tidak diblokir di sini: halamannya sudah
 * bertanda noindex, dan tanda itu baru terbaca kalau mesin pencari boleh membukanya.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/dasbor", "/editor/", "/pratinjau/", "/rsvp/", "/tamu/", "/mitra/dasbor"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
