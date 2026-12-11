-- Logo mitra di undangan: "Dipersembahkan oleh" kini bisa menampilkan logo usaha mitra.
-- Isinya path file di bucket invitation-media (folder mitra/), diisi admin.
alter table public.profiles
  add column business_logo text check (
    char_length(business_logo) <= 300 and business_logo ~ '^mitra/[0-9a-f-]{36}/[a-z0-9-]+\.(webp|png|jpg)$'
  );

-- Logo hanya diisi admin: isinya gambar yang tampil ke semua tamu undangan.
create or replace function private.guard_profile_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.role is distinct from old.role
    and not private.is_backend() and not private.is_admin() then
    raise exception 'Role hanya bisa diubah admin' using errcode = '42501';
  end if;
  if new.business_logo is distinct from old.business_logo
    and not private.is_backend() and not private.is_admin() then
    raise exception 'Logo mitra hanya bisa diubah admin' using errcode = '42501';
  end if;
  return new;
end;
$$;

create or replace function public.get_public_invitation(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'id', i.id,
    'slug', i.slug,
    'template_id', i.template_id,
    'content', i.content,
    'template_options', i.template_options,
    'trial', i.status = 'draft',
    'partner', case when p.id is null then null else jsonb_build_object(
      'name', p.business_name,
      'url', p.business_url,
      'logo', p.business_logo
    ) end
  )
  from public.invitations i
  left join public.profiles p on p.id = i.partner_id and p.role = 'partner'
  where i.slug = lower(p_slug)
    and (
      (i.status = 'active' and (i.active_until is null or i.active_until > now()))
      or (i.status = 'draft' and i.trial_until > now())
    );
$$;

-- File logo di folder mitra/ pada bucket invitation-media: hanya admin yang mengelola.
-- Tamu tetap bisa membuka gambarnya lewat URL publik (bucket public).
create policy "logo mitra: admin unggah"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'invitation-media' and split_part(name, '/', 1) = 'mitra' and (select private.is_admin()));

create policy "logo mitra: admin ganti"
  on storage.objects for update to authenticated
  using (bucket_id = 'invitation-media' and split_part(name, '/', 1) = 'mitra' and (select private.is_admin()))
  with check (bucket_id = 'invitation-media' and split_part(name, '/', 1) = 'mitra' and (select private.is_admin()));

create policy "logo mitra: admin hapus"
  on storage.objects for delete to authenticated
  using (bucket_id = 'invitation-media' and split_part(name, '/', 1) = 'mitra' and (select private.is_admin()));

create policy "logo mitra: admin lihat daftar"
  on storage.objects for select to authenticated
  using (bucket_id = 'invitation-media' and split_part(name, '/', 1) = 'mitra' and (select private.is_admin()));
