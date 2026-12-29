import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Betawi, dandanan care haji dan none penganten, di tepi Setu Babakan. Tampil di gaya sampul "Ilustrasi pengantin". */
export function BetawiCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/betawi-heritage"
      groom={{ ratio: 379 / 1040, height: 100, blink: [8.34, 48.35, 13.74] }}
      bride={{ ratio: 386 / 1040, height: 99, blink: [14.95, 34.4, 14.26] }}
      width={0.7}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Betawi"
    />
  );
}
