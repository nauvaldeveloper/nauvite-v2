import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Jawa berbusana beskap dan kebaya beludru hitam dengan paes, di depan pendopo keraton. Tampil di gaya sampul "Ilustrasi pengantin". */
export function JawaCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/javanese-keraton"
      groom={{ ratio: 340 / 1040, height: 100, blink: [6.86, 55.92, 15.71] }}
      bride={{ ratio: 293 / 1040, height: 95, blink: [10.74, 30.35, 18.59] }}
      width={0.585}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Jawa"
    />
  );
}
