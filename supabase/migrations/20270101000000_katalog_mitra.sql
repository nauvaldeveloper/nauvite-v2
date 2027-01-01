-- Halaman katalog untuk tiap mitra: /katalog/<catalog_slug>, memakai nama, logo, dan WhatsApp mitra.
-- Kosong berarti mitra itu belum punya halaman katalog.
alter table public.profiles
  add column catalog_slug text unique check (catalog_slug ~ '^[a-z0-9]([a-z0-9-]{1,48}[a-z0-9])$');

comment on column public.profiles.catalog_slug is 'Alamat halaman katalog mitra, diisi admin.';

-- Mitra yang sudah ada langsung mendapat alamat dari nama usahanya. Nama yang sama hanya diisi sekali.
with calon as (
  select id,
    trim(both '-' from left(trim(both '-' from regexp_replace(lower(business_name), '[^a-z0-9]+', '-', 'g')), 50)) as alamat,
    created_at
  from public.profiles
  where role = 'partner' and business_name is not null
), pilihan as (
  select distinct on (alamat) id, alamat from calon
  where alamat ~ '^[a-z0-9]([a-z0-9-]{1,48}[a-z0-9])$'
  order by alamat, created_at
)
update public.profiles p set catalog_slug = pilihan.alamat from pilihan where pilihan.id = p.id;

-- Alamat katalog dan logo hanya diisi admin.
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
  if new.catalog_slug is distinct from old.catalog_slug
    and not private.is_backend() and not private.is_admin() then
    raise exception 'Alamat katalog hanya bisa diubah admin' using errcode = '42501';
  end if;
  return new;
end;
$$;

-- Data mitra yang boleh dilihat umum, hanya untuk mitra yang punya halaman katalog.
create function public.get_partner_catalog(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'slug', p.catalog_slug,
    'name', p.business_name,
    'url', p.business_url,
    'logo', p.business_logo,
    'whatsapp', p.whatsapp
  )
  from public.profiles p
  where p.catalog_slug = lower(p_slug) and p.role = 'partner' and p.business_name is not null;
$$;

revoke all on function public.get_partner_catalog(text) from public;
grant execute on function public.get_partner_catalog(text) to anon, authenticated, service_role;
