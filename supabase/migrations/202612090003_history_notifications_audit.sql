-- Operational history, notifications, and auditable change tracking.
create table public.task_status_history (
 id uuid primary key default gen_random_uuid(),
 task_id uuid not null references public.tasks(id) on delete cascade,
 from_status public.task_status,
 to_status public.task_status not null,
 changed_by uuid references public.profiles(id) on delete set null,
 note text,
 created_at timestamptz not null default now()
);
create table public.dn_ticket_updates (
 id uuid primary key default gen_random_uuid(),
 ticket_id uuid not null references public.dn_tickets(id) on delete cascade,
 update_type text not null check (update_type in ('internal_note','dn_response','bank_response','status_change','escalation','resolution')),
 body text not null,
 previous_status public.ticket_status,
 new_status public.ticket_status,
 created_by uuid references public.profiles(id) on delete set null,
 created_at timestamptz not null default now()
);
create table public.license_events (
 id uuid primary key default gen_random_uuid(),
 license_id uuid not null references public.licenses(id) on delete cascade,
 event_type text not null check (event_type in ('issued','renewed','expiry_warning','expired','revoked','note')),
 event_date timestamptz not null default now(),
 details text,
 created_by uuid references public.profiles(id) on delete set null
);
create table public.notifications (
 id uuid primary key default gen_random_uuid(),
 recipient_id uuid not null references public.profiles(id) on delete cascade,
 title text not null,
 body text not null,
 category text not null default 'general',
 target_url text,
 read_at timestamptz,
 created_at timestamptz not null default now()
);
create table public.bank_contacts (
 id uuid primary key default gen_random_uuid(),
 bank_id uuid not null references public.banks(id) on delete cascade,
 name text not null,
 department text,
 email text,
 phone text,
 notes text,
 created_at timestamptz not null default now()
);
create table public.maintenance_windows (
 id uuid primary key default gen_random_uuid(),
 bank_id uuid not null references public.banks(id) on delete cascade,
 server_id uuid references public.servers(id) on delete set null,
 title text not null,
 description text,
 starts_at timestamptz not null,
 ends_at timestamptz not null,
 status text not null default 'planned' check (status in ('planned','in_progress','completed','cancelled')),
 created_by uuid references public.profiles(id) on delete set null,
 created_at timestamptz not null default now(),
 check (ends_at > starts_at)
);

create index task_history_task_date_idx on public.task_status_history(task_id,created_at desc);
create index ticket_updates_ticket_date_idx on public.dn_ticket_updates(ticket_id,created_at desc);
create index notifications_recipient_unread_idx on public.notifications(recipient_id,read_at,created_at desc);
create index maintenance_bank_date_idx on public.maintenance_windows(bank_id,starts_at);

alter table public.task_status_history enable row level security;
alter table public.dn_ticket_updates enable row level security;
alter table public.license_events enable row level security;
alter table public.notifications enable row level security;
alter table public.bank_contacts enable row level security;
alter table public.maintenance_windows enable row level security;

create policy "task history read members" on public.task_status_history for select to authenticated using(private.is_active_member());
create policy "task history insert team" on public.task_status_history for insert to authenticated with check(private.is_active_member() and changed_by=(select auth.uid()));
create policy "ticket updates read members" on public.dn_ticket_updates for select to authenticated using(private.is_active_member());
create policy "ticket updates insert team" on public.dn_ticket_updates for insert to authenticated with check(private.is_active_member() and created_by=(select auth.uid()));
create policy "license events read members" on public.license_events for select to authenticated using(private.is_active_member());
create policy "license events insert team" on public.license_events for insert to authenticated with check(private.has_any_role(array['admin','manager','engineer']::public.app_role[]) and created_by=(select auth.uid()));
create policy "notifications read own" on public.notifications for select to authenticated using(recipient_id=(select auth.uid()));
create policy "notifications update own" on public.notifications for update to authenticated using(recipient_id=(select auth.uid())) with check(recipient_id=(select auth.uid()));
create policy "bank contacts read members" on public.bank_contacts for select to authenticated using(private.is_active_member());
create policy "bank contacts write team" on public.bank_contacts for all to authenticated using(private.has_any_role(array['admin','manager','engineer']::public.app_role[])) with check(private.has_any_role(array['admin','manager','engineer']::public.app_role[]));
create policy "maintenance read members" on public.maintenance_windows for select to authenticated using(private.is_active_member());
create policy "maintenance write team" on public.maintenance_windows for all to authenticated using(private.has_any_role(array['admin','manager','engineer']::public.app_role[])) with check(private.has_any_role(array['admin','manager','engineer']::public.app_role[]));

-- Keep updated_at consistent for mutable operational entities.
create or replace function private.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;
do $$
declare t text;
begin
 foreach t in array array['profiles','banks','tasks','dn_tickets','servers','bank_projects','licenses','fixes','bank_product_installations'] loop
  execute format('drop trigger if exists set_updated_at on public.%I',t);
  execute format('create trigger set_updated_at before update on public.%I for each row execute function private.set_updated_at()',t);
 end loop;
end $$;

-- Audit only changed column names, never copy row values, IPs, credentials or document contents.
create or replace function private.write_activity_log()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
 entity uuid;
 changed text[];
begin
 if tg_op='DELETE' then entity := old.id; changed := array['deleted']; 
 elsif tg_op='INSERT' then entity := new.id; changed := array['created'];
 else
  entity := new.id;
  select array_agg(k) into changed
  from jsonb_object_keys(to_jsonb(new)) as keys(key)
  where to_jsonb(old)->key is distinct from to_jsonb(new)->key;
 end if;
 insert into public.activity_log(actor_id,entity_type,entity_id,action,details)
 values ((select auth.uid()),tg_table_name,entity,lower(tg_op),jsonb_build_object('changed_fields',coalesce(to_jsonb(changed),'[]'::jsonb)));
 if tg_op='DELETE' then return old; else return new; end if;
end $$;
revoke all on function private.write_activity_log() from public;
do $$
declare t text;
begin
 foreach t in array array['banks','tasks','dn_tickets','servers','licenses','fixes','bank_projects','bank_product_installations'] loop
  execute format('drop trigger if exists audit_changes on public.%I',t);
  execute format('create trigger audit_changes after insert or update or delete on public.%I for each row execute function private.write_activity_log()',t);
 end loop;
end $$;
