"""Membuat tiga lajur sampul tema untuk halaman katalog mitra (public/landing/dinding-1..3.webp).
Pakai (dari folder project): python scripts/dinding-katalog.py
Jalankan ulang kalau ada tema di daftar ini yang dihapus atau sampulnya berubah."""
from PIL import Image, ImageDraw

LAJUR = [
    ["danau-angsa-isi", "satu-garis-sampul", "javanese-keraton-isi", "surat-cinta-laut-sampul", "burgundy-isi"],
    ["royal-gold-midnight-sampul", "negeri-rajut-isi", "melati-putih-isi", "paspor-cinta-sampul", "minang-songket-isi"],
    ["pasar-malam-isi", "sage-garden-sampul", "sampul-majalah-sampul", "bali-dewata-isi", "coretan-kita-isi"],
]
W, GAP, R = 300, 20, 22

for n, nama in enumerate(LAJUR, 1):
    kartu = []
    for f in nama:
        im = Image.open(f"public/landing/{f}.webp").convert("RGB")
        im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        im = im.crop((0, 0, W, 520))
        topeng = Image.new("L", (W * 3, 520 * 3), 0)
        ImageDraw.Draw(topeng).rounded_rectangle((0, 0, W * 3 - 1, 520 * 3 - 1), R * 3, fill=255)
        im.putalpha(topeng.resize((W, 520), Image.LANCZOS))
        kartu.append(im)
    # Jarak ikut dihitung di bawah kartu terakhir supaya dua salinan lajur menyambung mulus.
    lajur = Image.new("RGBA", (W, len(kartu) * (520 + GAP)), (0, 0, 0, 0))
    for i, im in enumerate(kartu):
        lajur.paste(im, (0, i * (520 + GAP)), im)
    lajur.save(f"public/landing/dinding-{n}.webp", quality=72, method=6)

# Latar gambar preview WhatsApp (assets/og-katalog.jpg): tiga sampul di sisi kanan, sisi kiri kosong untuk logo dan nama mitra.
S = 2
og = Image.new("RGB", (1200 * S, 630 * S), "#17261f")
for f, x, y, putar in [("javanese-keraton-isi", 570, 96, 7), ("satu-garis-sampul", 880, 96, -7), ("danau-angsa-isi", 716, 46, 0)]:
    im = Image.open(f"public/landing/{f}.webp").convert("RGB")
    w, h = 262 * S, 567 * S
    im = im.resize((w, h), Image.LANCZOS)
    topeng = Image.new("L", (w, h), 0)
    ImageDraw.Draw(topeng).rounded_rectangle((0, 0, w - 1, h - 1), 30 * S, fill=255)
    bingkai = Image.new("RGBA", (w + 14 * S, h + 14 * S), (0, 0, 0, 0))
    ImageDraw.Draw(bingkai).rounded_rectangle((0, 0, w + 14 * S - 1, h + 14 * S - 1), 37 * S, fill="#0b120e")
    bingkai.paste(im, (7 * S, 7 * S), topeng)
    bingkai = bingkai.rotate(putar, Image.BICUBIC, expand=True)
    og.paste(bingkai, (x * S, y * S), bingkai)
og.resize((1200, 630), Image.LANCZOS).save("assets/og-katalog.jpg", quality=86)
