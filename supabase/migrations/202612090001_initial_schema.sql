-- RAYA Banking Operations Hub - initial schema
-- Apply to a dedicated Supabase project after reviewing security requirements.
create extension if not exists pgcrypto;

create type public.app_role as enum ('admin','manager','engineer','viewer');
create type public.task_status as enum ('open','in_progress','pending','completed','cancelled');
create type public.priority_level as enum ('low','medium','high','critical');
create type public.ticket_status as enum ('open','in_progress','waiting_dn','waiting_bank','resolved','closed');
create type public.environment_type as enum ('production','uat','development','dr');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  job_title text,
  role public.app_role not null default 'viewer',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.banks (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  short_name text,
  country text not null default 'Egypt',
  status text not null default 'active',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  vendor text,
  description text,
  created_at timestamptz not null default now()
);

create table public.bank_projects (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid not null references public.banks(id) on delete cascade,
  name text not null,
  description text,
  status text not null default 'active',
  start_date date,
  target_date date,
  created_at timestamptz not null default now()
);

create table public.bank_product_installations (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid not null references public.banks(id) on delete cascade,
  product_id uuid not null references public.products(id),
  current_version text,
  target_version text,
  environment public.environment_type not null default 'production',
  notes text,
  updated_at timestamptz not null default now(),
  unique(bank_id, product_id, environment)
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid references public.banks(id) on delete set null,
  project_id uuid references public.bank_projects(id) on delete set null,
  title text not null,
  description text,
  status public.task_status not null default 'open',
  priority public.priority_level not null default 'medium',
  owner_id uuid references public.profiles(id) on delete set null,
  due_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.dn_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  bank_id uuid references public.banks(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  title text not null,
  description text,
  status public.ticket_status not null default 'open',
  priority public.priority_level not null default 'medium',
  owner_id uuid references public.profiles(id) on delete set null,
  last_dn_response text,
  last_dn_response_at timestamptz,
  escalation_level text,
  resolution text,
  opened_at timestamptz not null default now(),
  resolved_at timestamptz,
  updated_at timestamptz not null default now()
);

create table public.servers (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid not null references public.banks(id) on delete cascade,
  environment public.environment_type not null,
  hostname text,
  ip_address inet,
  operating_system text,
  product_id uuid references public.products(id) on delete set null,
  product_version text,
  notes text,
  created_at timestamptz not null default now()
);

create table public.licenses (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid not null references public.banks(id) on delete cascade,
  server_id uuid references public.servers(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  license_reference text,
  issued_at date,
  expires_at date,
  reminder_days integer not null default 30,
  status text not null default 'active',
  notes text,
  created_at timestamptz not null default now()
);

create table public.fixes (
  id uuid primary key default gen_random_uuid(),
  bank_id uuid references public.banks(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  title text not null,
  version text,
  artifact_path text,
  applied_at timestamptz,
  environment public.environment_type,
  test_result text,
  promoted_to_production boolean not null default false,
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.knowledge_files (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  storage_path text not null,
  bank_id uuid references public.banks(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  version text,
  description text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.task_comments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.activity_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index tasks_status_due_idx on public.tasks(status, due_at);
create index tasks_bank_idx on public.tasks(bank_id);
create index tickets_status_idx on public.dn_tickets(status);
create index tickets_bank_idx on public.dn_tickets(bank_id);
create index licenses_expiry_idx on public.licenses(expires_at);
create index activity_entity_idx on public.activity_log(entity_type, entity_id, created_at desc);

-- Enable RLS by default. Policies are intentionally deny-by-default until
-- the organization's membership, invitation and role model is configured.
alter table public.profiles enable row level security;
alter table public.banks enable row level security;
alter table public.products enable row level security;
alter table public.bank_projects enable row level security;
alter table public.bank_product_installations enable row level security;
alter table public.tasks enable row level security;
alter table public.dn_tickets enable row level security;
alter table public.servers enable row level security;
alter table public.licenses enable row level security;
alter table public.fixes enable row level security;
alter table public.knowledge_files enable row level security;
alter table public.task_comments enable row level security;
alter table public.activity_log enable row level security;

-- No public/anon policies are created. Add authenticated policies after
-- deciding which Raya team roles may read/write each operational data domain.
