-- Role-aware access model and audit/storage foundations.
create schema if not exists private;

create or replace function private.is_active_member()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_active = true
  );
$$;

create or replace function private.has_any_role(allowed public.app_role[])
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.is_active = true and p.role = any(allowed)
  );
$$;

revoke all on function private.is_active_member() from public;
revoke all on function private.has_any_role(public.app_role[]) from public;
grant usage on schema private to authenticated;
grant execute on function private.is_active_member() to authenticated;
grant execute on function private.has_any_role(public.app_role[]) to authenticated;

-- Profile rows are provisioned by an administrator. Users cannot self-assign roles.
create policy "profile read self or admin" on public.profiles for select to authenticated
using (id = (select auth.uid()) or private.has_any_role(array['admin','manager']::public.app_role[]));
create policy "profile admin manage" on public.profiles for all to authenticated
using (private.has_any_role(array['admin']::public.app_role[]))
with check (private.has_any_role(array['admin']::public.app_role[]));

-- All active members can read operational reference and work records.
create policy "banks read members" on public.banks for select to authenticated using (private.is_active_member());
create policy "products read members" on public.products for select to authenticated using (private.is_active_member());
create policy "projects read members" on public.bank_projects for select to authenticated using (private.is_active_member());
create policy "installations read members" on public.bank_product_installations for select to authenticated using (private.is_active_member());
create policy "tasks read members" on public.tasks for select to authenticated using (private.is_active_member());
create policy "tickets read members" on public.dn_tickets for select to authenticated using (private.is_active_member());
create policy "servers read members" on public.servers for select to authenticated using (private.is_active_member());
create policy "licenses read members" on public.licenses for select to authenticated using (private.is_active_member());
create policy "fixes read members" on public.fixes for select to authenticated using (private.is_active_member());
create policy "knowledge read members" on public.knowledge_files for select to authenticated using (private.is_active_member());
create policy "comments read members" on public.task_comments for select to authenticated using (private.is_active_member());

-- Engineers, managers and admins can create/update operational records.
create policy "banks write team" on public.banks for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "banks update team" on public.banks for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "banks delete managers" on public.banks for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "products manage admins" on public.products for all to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]))
with check (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "projects insert team" on public.bank_projects for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "projects update team" on public.bank_projects for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "projects delete managers" on public.bank_projects for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "installations insert team" on public.bank_product_installations for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "installations update team" on public.bank_product_installations for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "installations delete managers" on public.bank_product_installations for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "tasks insert team" on public.tasks for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "tasks update team" on public.tasks for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "tasks delete managers" on public.tasks for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "tickets insert team" on public.dn_tickets for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "tickets update team" on public.dn_tickets for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "tickets delete managers" on public.dn_tickets for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "servers insert team" on public.servers for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "servers update team" on public.servers for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "servers delete managers" on public.servers for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "licenses insert team" on public.licenses for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "licenses update team" on public.licenses for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "licenses delete managers" on public.licenses for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "fixes insert team" on public.fixes for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "fixes update team" on public.fixes for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "fixes delete managers" on public.fixes for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "knowledge insert team" on public.knowledge_files for insert to authenticated
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "knowledge update team" on public.knowledge_files for update to authenticated
using (private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "knowledge delete managers" on public.knowledge_files for delete to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]));

create policy "comments insert team" on public.task_comments for insert to authenticated
with check (private.is_active_member() and author_id = (select auth.uid()));
create policy "comments delete own or managers" on public.task_comments for delete to authenticated
using (author_id = (select auth.uid()) or private.has_any_role(array['admin','manager']::public.app_role[]));

-- Audit events can be read by managers/admins and appended by active users only.
create policy "activity read managers" on public.activity_log for select to authenticated
using (private.has_any_role(array['admin','manager']::public.app_role[]) or actor_id = (select auth.uid()));
create policy "activity insert active" on public.activity_log for insert to authenticated
with check (private.is_active_member() and actor_id = (select auth.uid()));

-- Private documents bucket. Objects are never public; only authenticated active members.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('raya-knowledge','raya-knowledge',false,26214400,
array['application/pdf','text/plain','text/csv','application/zip','application/x-7z-compressed','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.openxmlformats-officedocument.presentationml.presentation'])
on conflict (id) do nothing;

create policy "knowledge storage read members" on storage.objects for select to authenticated
using (bucket_id='raya-knowledge' and private.is_active_member());
create policy "knowledge storage upload team" on storage.objects for insert to authenticated
with check (bucket_id='raya-knowledge' and private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "knowledge storage update team" on storage.objects for update to authenticated
using (bucket_id='raya-knowledge' and private.has_any_role(array['admin','manager','engineer']::public.app_role[]))
with check (bucket_id='raya-knowledge' and private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "knowledge storage delete managers" on storage.objects for delete to authenticated
using (bucket_id='raya-knowledge' and private.has_any_role(array['admin','manager']::public.app_role[]));
