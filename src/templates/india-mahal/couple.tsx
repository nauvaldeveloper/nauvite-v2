import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin membawa kalungan bunga (varmala), di halaman pertama gaya sampul "Ilustrasi pengantin". */
export function IndiaCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/india-mahal"
      groom={{ ratio: 381 / 1040, height: 100, blink: [12.34, 54.26, 13.48] }}
      bride={{ ratio: 580 / 1040, height: 95, blink: [8.52, 37.96, 9.26] }}
      width={0.84}
      label="Ilustrasi pengantin India membawa kalungan bunga"
    />
  );
}
