"use client";

import { useActionState, useState, useTransition } from "react";
import { Button, Field, Input, Notice } from "@/components/ui";
import { CredentialsCard } from "@/components/panel/credentials";
import { CopyButton } from "@/components/invitation/copy-button";
import { createPartner, resetPassword, setPartnerCatalogSlug, updatePartner, type AccountState, type PartnerState, type SimpleState } from "@/lib/admin/actions";

/** Tombol "Buat password baru" di tabel mitra. Password tidak pernah bisa dilihat ulang, jadi caranya dibuat baru. */
export function PartnerResetPassword({
  partnerId,
  login,
  whatsapp,
  businessName,
}: {
  partnerId: string;
  login: string | null;
  whatsapp: string | null;
  businessName: string | null;
}) {
  const [state, setState] = useState<AccountState>({});
  const [pending, start] = useTransition();

  if (!login) return <span className="text-[#5b655f]">-</span>;

  return (
    <div>
      <span>{login}</span>
      <button
        type="button"
        disabled={pending}
        className="mt-1 block text-[13px] font-medium text-[#96711f] hover:underline disabled:opacity-60"
        onClick={() => {
          if (!confirm(`Buat password baru untuk ${businessName ?? "mitra ini"}? Password lama tidak bisa dipakai lagi.`)) return;
          start(async () => setState(await resetPassword(partnerId, login, whatsapp)));
        }}
      >
        {pending ? "Membuat..." : "Buat password baru"}
      </button>
      {state.error ? (
        <div className="mt-2">
          <Notice tone="error">{state.error}</Notice>
        </div>
      ) : null}
      {state.credentials ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#17261f]/50 p-4" role="dialog" aria-modal="true">
          <div className="grid w-full max-w-md gap-3 rounded-2xl bg-[#fffdf8] p-5 shadow-xl">
            <CredentialsCard
              title={`Password baru ${businessName ?? "mitra"}`}
              login={state.credentials.login}
              password={state.credentials.password}
              whatsapp={state.credentials.whatsapp}
            />
            <Button variant="secondary" onClick={() => setState({})}>
              Tutup
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Tombol "Ubah data": nama usaha, link, dan nomor WhatsApp mitra. */
export function PartnerEdit({
  partnerId,
  name,
  url,
  whatsapp,
}: {
  partnerId: string;
  name: string | null;
  url: string | null;
  whatsapp: string | null;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="block text-[13px] font-medium text-[#96711f] hover:underline">
        {whatsapp ? "Ubah data" : "Isi nomor WA"}
      </button>
      {open ? <PartnerEditDialog partnerId={partnerId} name={name} url={url} whatsapp={whatsapp} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function PartnerEditDialog({
  partnerId,
  name,
  url,
  whatsapp,
  onClose,
}: {
  partnerId: string;
  name: string | null;
  url: string | null;
  whatsapp: string | null;
  onClose: () => void;
}) {
  const [values, setValues] = useState({
    businessName: name ?? "",
    businessUrl: url ?? "",
    whatsapp: whatsapp?.replace(/^62/, "0") ?? "",
  });
  const [state, action, pending] = useActionState<SimpleState, FormData>(async (prev, form) => {
    const res = await updatePartner(partnerId, prev, form);
    if (!res.error) onClose();
    return res;
  }, {});
  // Isian dipegang di sini supaya tidak kembali ke data lama kalau ada yang salah ketik.
  const bind = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
  });

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#17261f]/50 p-4" role="dialog" aria-modal="true" aria-label="Ubah data mitra">
      <form action={action} className="grid w-full max-w-md gap-4 rounded-2xl bg-[#fffdf8] p-6 shadow-xl">
        <h3 className="font-display text-xl">Ubah data mitra</h3>
        {state.error ? <Notice tone="error">{state.error}</Notice> : null}
        <Field label="Nama usaha" htmlFor="e-name" hint="Tampil di undangan dan halaman katalognya. Alamat link katalog tidak berubah.">
          <Input id="e-name" required {...bind("businessName")} />
        </Field>
        <Field label="Link Instagram atau website" htmlFor="e-url">
          <Input id="e-url" type="url" placeholder="https://instagram.com/..." {...bind("businessUrl")} />
        </Field>
        <Field label="Nomor WhatsApp" htmlFor="e-wa" hint="Pilihan tema dari halaman katalog dikirim ke nomor ini.">
          <Input id="e-wa" inputMode="tel" placeholder="08xxxxxxxxxx" {...bind("whatsapp")} />
        </Field>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={pending}>
            Batal
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </form>
    </div>
  );
}

/** Link halaman katalog mitra, dengan tombol salin dan ganti alamat. */
export function PartnerCatalogLink({ partnerId, slug, siteUrl }: { partnerId: string; slug: string | null; siteUrl: string }) {
  const [editing, setEditing] = useState(false);
  const [state, action, pending] = useActionState<SimpleState, FormData>(async (prev, form) => {
    const res = await setPartnerCatalogSlug(partnerId, prev, form);
    if (!res.error) setEditing(false);
    return res;
  }, {});
  const link = "text-[13px] font-medium text-[#96711f] hover:underline disabled:opacity-60";

  if (editing) {
    return (
      <form action={action} className="mt-2 grid gap-1.5">
        <label className="text-[13px] text-[#5b655f]" htmlFor={`k-${partnerId}`}>
          Alamat katalog, kosongkan untuk mematikan
        </label>
        <Input id={`k-${partnerId}`} name="slug" defaultValue={slug ?? ""} autoCapitalize="none" placeholder="mis. ra-wedding" />
        {state.error ? <span className="text-[13px] text-red-700">{state.error}</span> : null}
        <span className="flex gap-3">
          <button type="submit" disabled={pending} className={link}>{pending ? "Menyimpan..." : "Simpan"}</button>
          <button type="button" onClick={() => setEditing(false)} className={link}>Batal</button>
        </span>
      </form>
    );
  }
  return (
    <div className="mt-2">
      {slug ? (
        <a href={`/katalog/${slug}`} target="_blank" rel="noreferrer" className="text-[13px] hover:underline">
          /katalog/{slug}
        </a>
      ) : (
        <span className="text-[13px] text-[#5b655f]">Belum punya halaman katalog</span>
      )}
      <span className="flex gap-3">
        {slug ? <CopyButton value={`${siteUrl}/katalog/${slug}`} label="Salin link" className={link} /> : null}
        <button type="button" onClick={() => setEditing(true)} className={link}>{slug ? "Ganti alamat" : "Buat halaman"}</button>
      </span>
    </div>
  );
}

export function PartnerForm() {
  const [state, action, pending] = useActionState<PartnerState, FormData>(createPartner, {});

  if (state.credentials) {
    return (
      <div className="grid gap-3">
        <CredentialsCard
          title={`Akun mitra ${state.credentials.businessName} sudah dibuat`}
          login={state.credentials.login}
          password={state.credentials.password}
          whatsapp={state.credentials.whatsapp}
        />
        <Button variant="secondary" onClick={() => location.reload()}>
          Tambah mitra lain
        </Button>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      {state.error ? <Notice tone="error">{state.error}</Notice> : null}
      <Field label="Nama usaha" htmlFor="p-name" hint='Tampil di undangan: "Dipersembahkan oleh ..."'>
        <Input id="p-name" name="businessName" required placeholder="mis. Sahabat Wedding" />
      </Field>
      <Field label="Link Instagram atau website" htmlFor="p-url">
        <Input id="p-url" name="businessUrl" type="url" placeholder="https://instagram.com/..." />
      </Field>
      <Field label="Nama pemilik" htmlFor="p-owner">
        <Input id="p-owner" name="fullName" />
      </Field>
      <Field label="Username login" htmlFor="p-login" hint="Bisa juga email mitra.">
        <Input id="p-login" name="login" required autoCapitalize="none" placeholder="mis. sahabatwedding" />
      </Field>
      <Field label="Nomor WhatsApp" htmlFor="p-wa">
        <Input id="p-wa" name="whatsapp" inputMode="tel" placeholder="08xxxxxxxxxx" />
      </Field>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Membuat..." : "Buat akun mitra"}
        </Button>
      </div>
    </form>
  );
}
