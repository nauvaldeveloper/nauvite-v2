import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Minang berbusana beludru merah dengan suntiang dan saluak, di depan rumah gadang. Tampil di gaya sampul "Ilustrasi pengantin". */
export function MinangCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/minang-songket"
      groom={{ ratio: 351 / 1040, height: 100, blink: [10.97, 55.62, 13.02] }}
      bride={{ ratio: 345 / 1040, height: 100, blink: [16.03, 25.65, 15.51] }}
      width={0.67}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Minang"
    />
  );
}
