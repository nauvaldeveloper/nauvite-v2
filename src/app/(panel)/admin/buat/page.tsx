import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { listPartners } from "@/lib/admin/data";
import { categoryName } from "@/components/panel/format";
import type { TemplateManifest } from "@/templates/manifest";
import { TEMPLATES } from "@/templates/registry";
import { CreateInvitationForm } from "./form";

export const metadata: Metadata = { title: "Buat undangan | Admin Nauvite" };
// Selalu butuh data login, jadi tidak disiapkan lebih dulu (lihat layout admin).
export const instant = false;

/** Pilihan warna tema (isian "palette" di manifest), dengan warna bulatan untuk ditampilkan. */
function paletteChoices(t: TemplateManifest) {
  const field = t.fields.find((f) => f.key === "palette" && f.type === "select");
  if (!field || field.type !== "select") return null;
  return {
    default: field.default,
    options: field.options.map((o) => ({
      value: o.value,
      label: o.label,
      color: t.paletteSwatches?.[o.value] ?? t.swatch,
    })),
  };
}

export default async function NewInvitationPage() {
  const partners = await listPartners();
  return (
    <>
      <PageHeader
        title="Buat undangan"
        description="Buat undangan dan akun login klien sekaligus. Isi undangan selanjutnya bisa dilengkapi klien sendiri."
      />
      <CreateInvitationForm
        templates={TEMPLATES.map((t: TemplateManifest) => ({
          id: t.id,
          name: t.name,
          category: categoryName(t),
          occasion: t.occasion ?? "pernikahan",
          palettes: paletteChoices(t),
        }))}
        partners={partners.map((p) => ({ id: p.id, name: p.business_name ?? "Mitra" }))}
      />
    </>
  );
}
