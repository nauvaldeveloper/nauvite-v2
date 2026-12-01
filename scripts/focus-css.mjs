// Membuat src/app/focus.css: satu aturan object-position untuk setiap titik fokus foto.
// Jalankan ulang kalau FOCUS_STEP di src/lib/invitation/focus.ts diubah: node scripts/focus-css.mjs
import fs from "node:fs";
const STEP = 10;
let css = "/* Dibuat otomatis oleh scripts/focus-css.mjs. Lihat src/lib/invitation/focus.ts. */\n";
for (let x = 0; x <= 100; x += STEP)
  for (let y = 0; y <= 100; y += STEP) {
    if (x === 50 && y === 50) continue;
    css += `img[src$="#f=${x}-${y}"]{object-position:${x}% ${y}%!important}\n`;
  }
fs.writeFileSync(new URL("../src/app/focus.css", import.meta.url), css);
