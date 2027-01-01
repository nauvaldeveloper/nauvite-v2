import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Header keamanan untuk semua halaman. Bingkai (iframe) hanya boleh dari situs
  // sendiri (pratinjau HP di editor), supaya halaman login/admin tidak bisa
  // disisipkan situs lain (clickjacking). HSTS sudah dipasang Vercel.
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
  // Tema yang sudah dihapus atau digabung: link demo lama diarahkan ke tempat yang masih ada.
  redirects() {
    return [
      { source: "/:demo(contoh-bioskop.*|contoh-galeri-seni.*)", destination: "/tema", permanent: false },
      { source: "/coba/contoh-floral-light", destination: "/coba/contoh-royal-gold-floral", permanent: false },
      { source: "/coba/contoh-midnight-dark", destination: "/coba/contoh-royal-gold-midnight", permanent: false },
      { source: "/tema/:id(bioskop|galeri-seni)", destination: "/tema", permanent: false },
      { source: "/tema/:id(floral-light|midnight-dark)", destination: "/tema/royal-gold", permanent: false },
      { source: "/katalog", destination: "/tema", permanent: false },
      { source: "/undangan-digital", destination: "/tema", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Tailwind hanya untuk CSS biasa. File *.module.css (CSS khusus tiap
        // template) dibiarkan diproses Next.js sebagai CSS module.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
