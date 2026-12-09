-- Bootstrap invited users safely and remove overlapping permissive SELECT policies.
-- Public self-signup must remain disabled in Supabase Auth settings.
create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role, is_active)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'full_name',''), split_part(coalesce(new.email,''),'@',1), 'Raya User'),
    'viewer',
    true
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function private.handle_new_auth_user() from public;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute function private.handle_new_auth_user();

-- Profiles: keep self/admin SELECT policy; admin policy only mutates rows.
drop policy if exists "profile admin manage" on public.profiles;
create policy "profile admin insert" on public.profiles for insert to authenticated
with check (private.has_any_role(array['admin']::public.app_role[]));
create policy "profile admin update" on public.profiles for update to authenticated
using (private.has_any_role(array['admin']::public.app_role[]))
with check (private.has_any_role(array['admin']::public.app_role[]));
create policy "profile admin delete" on public.profiles for delete to authenticated
using (private.has_any_role(array['admin']::public.app_role[]));

-- Products: split writes from SELECT.
drop policy if exists "products manage admins" on public.products;
create policy "products insert managers" on public.products for insert to authenticated
with check (private.has_any_role(array['admin','manager']::public.app_role[]));
create policy "products update managers" on public.products for update to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]))
with check (private.has_any_role(array['admin','manager']::public.app_role[]));
create policy "products delete managers" on public.products for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

-- Contacts and maintenance: avoid FOR ALL policies also granting a second SELECT path.
drop policy if exists "bank contacts write team" on public.bank_contacts;
create policy "bank contacts insert team" on public.bank_contacts for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "bank contacts update team" on public.bank_contacts for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "bank contacts delete managers" on public.bank_contacts for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

drop policy if exists "maintenance write team" on public.maintenance_windows;
create policy "maintenance insert team" on public.maintenance_windows for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "maintenance update team" on public.maintenance_windows for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "maintenance delete managers" on public.maintenance_windows for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));
