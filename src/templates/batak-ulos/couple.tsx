import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Batak Toba berselendang ulos dengan sortali, di depan rumah bolon. Tampil di gaya sampul "Ilustrasi pengantin". */
export function BatakCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/batak-ulos"
      groom={{ ratio: 344 / 1040, height: 100, blink: [8.29, 55.76, 12.93] }}
      bride={{ ratio: 324 / 1040, height: 95, blink: [6.84, 25.95, 15.82] }}
      width={0.64}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Batak"
    />
  );
}
