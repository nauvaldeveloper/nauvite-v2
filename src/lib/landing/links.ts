/** Demo yang dibuka dari web Nauvite: `coba=1` memunculkan bilah "Coba gratis". Link demo yang dibagikan mitra tidak memakainya. */
export const demoHref = (slug: string) => `/${slug}?to=Tamu+Undangan&coba=1`;

/** Mulai coba gratis, dengan tema yang sudah terpilih kalau ada. */
export const trialHref = (slug?: string) => (slug ? `/daftar?tema=${slug}` : "/daftar");
