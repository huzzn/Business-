-- Enums
create type client_status as enum ('Lead', 'Trial', 'Active', 'Churned');
create type client_plan as enum ('Free Audit', 'Track', 'Track + Assist');
create type employee_role as enum ('Teacher', 'Lead Teacher', 'Director', 'Assistant', 'Volunteer');
create type obligation_category as enum ('License', 'Staff Cert', 'Background Check', 'Inspection', 'Insurance', 'Business Reg', 'Food', 'Vehicle', 'Other');
create type obligation_status as enum ('Active', 'Due Soon', 'Overdue', 'Renewed');

-- Clients
create table clients (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  owner_name text not null default '',
  phone text not null default '',
  email text not null default '',
  town text not null default '',
  status client_status not null default 'Lead',
  plan client_plan not null default 'Free Audit',
  monthly_price numeric not null default 0,
  date_onboarded date,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Employees
create table employees (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  full_name text not null,
  role employee_role not null default 'Teacher',
  hire_date date,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Obligations
create table obligations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  employee_id uuid references employees(id) on delete set null,
  obligation_name text not null,
  category obligation_category not null default 'Other',
  issuing_agency text not null default '',
  renewal_procedure text not null default '',
  renewal_link text not null default '',
  last_renewed date,
  expiration_date date not null,
  renewal_window_days int not null default 60,
  status_override obligation_status,
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Indexes
create index idx_obligations_expiration on obligations(expiration_date);
create index idx_obligations_client on obligations(client_id);
create index idx_employees_client on employees(client_id);

-- RLS
alter table clients enable row level security;
alter table employees enable row level security;
alter table obligations enable row level security;

create policy "Authenticated users full access on clients"
  on clients for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users full access on employees"
  on employees for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users full access on obligations"
  on obligations for all
  to authenticated
  using (true)
  with check (true);
