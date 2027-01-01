/** Alamat dasar website, tanpa garis miring di akhir. Diatur lewat NEXT_PUBLIC_SITE_URL di Vercel. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
