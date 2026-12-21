import { defineManifest } from "../manifest";
import { adatFields } from "../adat/theme";

export default defineManifest({
  id: "islami-zamrud",
  name: "Islami Zamrud",
  category: "adat",
  tier: "premium",
  region: "Islami",
  description:
    "Fajar dengan bulan sabit, masjid putih berkubah hijau di taman berkolam, dan sepasang lentera kuningan, dibuka dengan pintu kayu berpola bintang delapan. Ornamen kubah dan lentera emas, mawar putih dan melati, tanpa ilustrasi tokoh.",
  badges: ["baru"],
  withPhoto: true,
  swatch: { background: "#e6eadb", accent: "#1d5a43", text: "#13261d" },
  version: 2,
  fields: adatFields("#0f3326", "Buka Undangan"),
});
