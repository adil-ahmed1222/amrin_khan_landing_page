-- Amrin Khan private appointment requests.
-- Paste this whole script into the Supabase SQL Editor and run it before production.
-- Safe to run again. The public site may insert a request. It cannot read, edit, or delete any row.
-- A signed-in Supabase user is not staff. Read submissions from the Supabase dashboard only.

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  occasion text not null,
  event_date date,
  vision text not null default '',
  consent boolean not null default false,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  constraint appointments_full_name_length check (char_length(btrim(full_name)) between 2 and 100),
  constraint appointments_phone_length check (char_length(btrim(phone)) between 8 and 18),
  constraint appointments_email_length check (char_length(btrim(email)) between 3 and 255),
  constraint appointments_vision_length check (char_length(vision) <= 1000),
  constraint appointments_occasion_known check (
    occasion in ('Bridal', 'Wedding guest', 'Groom', 'Festive', 'Other')
  ),
  constraint appointments_consent_required check (consent = true),
  constraint appointments_status_known check (
    status in ('new', 'contacted', 'confirmed', 'closed')
  )
);

comment on table public.appointments is
  'Private appointment requests from the Amrin Khan landing page.';

create index if not exists appointments_created_at_idx
  on public.appointments (created_at desc);

create index if not exists appointments_status_idx
  on public.appointments (status);

alter table public.appointments enable row level security;

alter table public.appointments drop constraint if exists appointments_email_shape;
alter table public.appointments add constraint appointments_email_shape
  check (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$');

alter table public.appointments drop constraint if exists appointments_phone_shape;
alter table public.appointments add constraint appointments_phone_shape
  check (phone ~ '^[+0-9][0-9[:space:]-]{7,17}$');

alter table public.appointments drop constraint if exists appointments_event_date_window;
alter table public.appointments add constraint appointments_event_date_window
  check (event_date is null or (event_date >= (current_date - 1) and event_date <= (current_date + 1825)));

create index if not exists appointments_email_created_idx
  on public.appointments (lower(email), created_at desc);

-- The website uses the publishable key, which acts as anon. Nobody else can read the table.
revoke all on table public.appointments from public, anon, authenticated;
grant insert on table public.appointments to anon;
grant select, insert, update, delete on table public.appointments to service_role;

drop policy if exists "Signed-in staff can read appointments" on public.appointments;
drop policy if exists "Signed-in staff can update appointments" on public.appointments;
drop policy if exists "Public can request an appointment" on public.appointments;
create policy "Public can request an appointment"
  on public.appointments
  for insert
  to anon
  with check (
    consent = true
    and char_length(btrim(full_name)) between 2 and 100
    and char_length(btrim(phone)) between 8 and 18
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    and char_length(vision) <= 1000
    and occasion in ('Bridal', 'Wedding guest', 'Groom', 'Festive', 'Other')
    and status = 'new'
    and (event_date is null or (event_date >= (current_date - 1) and event_date <= (current_date + 1825)))
  );

create or replace function public.guard_appointment_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  email_count integer;
  burst_count integer;
begin
  new.full_name := btrim(new.full_name);
  new.phone := btrim(new.phone);
  new.email := lower(btrim(new.email));
  new.vision := btrim(new.vision);
  new.status := 'new';

  select count(*) into email_count
  from public.appointments
  where lower(email) = new.email
    and created_at > now() - interval '1 hour';
  if email_count >= 3 then
    raise exception 'appointment rate limit' using errcode = 'P0001';
  end if;

  select count(*) into burst_count
  from public.appointments
  where created_at > now() - interval '10 minutes';
  if burst_count >= 40 then
    raise exception 'appointment rate limit' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists appointments_guard_insert on public.appointments;
create trigger appointments_guard_insert
  before insert on public.appointments
  for each row
  execute function public.guard_appointment_insert();

revoke all on function public.guard_appointment_insert() from public, anon, authenticated;
