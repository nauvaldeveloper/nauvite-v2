import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Bali berbusana payas dengan gelungan emas, di depan candi bentar. Tampil di gaya sampul "Ilustrasi pengantin". */
export function BaliCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/bali-dewata"
      groom={{ ratio: 327 / 1040, height: 100, blink: [7.34, 53.78, 13.45] }}
      bride={{ ratio: 267 / 1040, height: 100, blink: [16.2, 26.53, 22.19] }}
      width={0.6}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Bali"
    />
  );
}
