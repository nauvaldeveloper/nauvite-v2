import { defineManifest } from "../manifest";
import { stageFields } from "../panggung/fields";

export default defineManifest({
  id: "tirai-beludru",
  name: "Tirai Beludru",
  category: "signature",
  tier: "premium",
  description:
    "Tirai beludru merah marun berjumbai emas. Begitu disibak, lampu kristal menyala dan foto kalian berdiri di tengah panggung dalam bingkai emas.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#4a0f18", accent: "#e3bd74", text: "#fbeed8" },
  giftAddress: true,
  version: 1,
  fields: stageFields({
    opening:
      "Setiap kisah punya babak terindahnya, dan kami ingin Anda menyaksikan babak itu bersama kami.\n\nDengan senang hati kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan pernikahan kami.",
    moving: "Cahaya lampu kristal berpendar pelan. Kalau dimatikan, gambarnya diam.",
  }),
});
