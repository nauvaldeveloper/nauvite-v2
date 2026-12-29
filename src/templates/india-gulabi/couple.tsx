import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Muslim India berbusana fuchsia, di halaman pertama gaya sampul "Ilustrasi pengantin". */
export function GulabiCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/india-gulabi"
      groom={{ ratio: 367 / 1040, height: 100, blink: [11.36, 55.15, 12.87] }}
      bride={{ ratio: 580 / 1040, height: 96, blink: [8.13, 36.81, 11.11] }}
      width={0.82}
      label="Ilustrasi pengantin India berbusana merah muda"
    />
  );
}
