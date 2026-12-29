import { MovingCouple, type HeroArtProps } from "../adat/couple";

/** Pengantin Sunda berbusana putih gading dengan siger dan bendo, di depan rumah julang ngapak. Tampil di gaya sampul "Ilustrasi pengantin". */
export function SundaCouple({ only }: HeroArtProps) {
  return (
    <MovingCouple
      only={only}
      dir="/templates/sundanese-elegance"
      groom={{ ratio: 358 / 1040, height: 100, blink: [6.27, 54.01, 15.07] }}
      bride={{ ratio: 441 / 1040, height: 97, blink: [11.47, 18.87, 13.68] }}
      width={0.73}
      ground="/templates/adat/kelopak-lantai.webp"
      label="Ilustrasi pengantin Sunda"
    />
  );
}
