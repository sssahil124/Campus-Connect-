-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table floors(id text primary key, name text not null, w numeric not null default 100, h numeric not null default 108, bg jsonb not null default '[]', sort int not null default 0);
create table locations(id text primary key, floor_id text not null references floors(id), name text not null, type text not null default 'Room', x numeric, y numeric, w numeric, h numeric, info text, verified boolean not null default false);
create table links(a text references locations(id) on delete cascade, b text references locations(id) on delete cascade, primary key(a,b));
create table offices(id text primary key, name text not null, purpose text, location text, contact text, issue text);
create table resources(id text primary key, title text not null, category text, description text, url text);
create table events(id text primary key, title text not null, date text, description text, place text);
create table qr_codes(code text primary key default substr(replace(gen_random_uuid()::text,'-',''),1,12), location_id text not null references locations(id) on delete cascade, active boolean not null default true, created_at timestamptz not null default now());
create table feedback(id bigint generated always as identity primary key, category text not null default 'General', message text not null check(char_length(message) between 5 and 1000), contact text check(char_length(contact) <= 200), status text not null default 'new' check(status in ('new','seen','resolved')), created_at timestamptz not null default now());
create table profiles(id uuid primary key references auth.users on delete cascade, is_admin boolean not null default false);

create function is_admin() returns boolean language sql security definer set search_path = public stable
as $$ select coalesce((select is_admin from profiles where id = auth.uid()), false) $$;

alter table floors enable row level security; alter table locations enable row level security; alter table links enable row level security;
alter table offices enable row level security; alter table resources enable row level security; alter table events enable row level security;
alter table qr_codes enable row level security; alter table feedback enable row level security; alter table profiles enable row level security;

-- Public content: anyone reads, only admins change.
do $$ declare t text; begin
  foreach t in array array['floors','locations','links','offices','resources','events'] loop
    execute format('create policy "read %1$s" on %1$s for select using (true)', t);
    execute format('create policy "admin write %1$s" on %1$s for all to authenticated using (is_admin()) with check (is_admin())', t);
  end loop; end $$;

grant execute on function is_admin() to anon, authenticated;
create policy "read active qr" on qr_codes for select using (active or is_admin());
create policy "admin write qr" on qr_codes for all to authenticated using (is_admin()) with check (is_admin());
create policy "anyone sends feedback" on feedback for insert to anon, authenticated with check (status = 'new');
create policy "admin reads feedback" on feedback for select to authenticated using (is_admin());
create policy "admin updates feedback" on feedback for update to authenticated using (is_admin()) with check (is_admin());
create policy "read own profile" on profiles for select to authenticated using (id = auth.uid());
-- No profile write policy: make yourself admin in the SQL Editor (see README).

-- New Supabase projects do not give the API roles table access by default. Grant only what RLS then narrows.
grant select on floors, locations, links, offices, resources, events, qr_codes to anon, authenticated;
grant insert, update, delete on floors, locations, links, offices, resources, events, qr_codes to authenticated;
grant insert on feedback to anon, authenticated;
grant select, update on feedback to authenticated;
grant select on profiles to authenticated;

-- Stage 5: faculty/HOD directory and verified flags
alter table offices add column verified boolean not null default false;
alter table events add column verified boolean not null default false;
create table staff(id text primary key default substr(replace(gen_random_uuid()::text,'-',''),1,10), name text not null, role text, department text, location text, contact text, verified boolean not null default false);
alter table staff enable row level security;
create policy "read staff" on staff for select using (true);
create policy "admin write staff" on staff for all to authenticated using (is_admin()) with check (is_admin());
grant select on staff to anon, authenticated;
grant insert, update, delete on staff to authenticated;

-- Stage 7 hardening: admin check moves to a private schema (not callable through the public API); split admin policies.
create schema if not exists private;
grant usage on schema private to anon, authenticated;
create function private.is_admin() returns boolean language sql security definer set search_path = public stable
as $$ select coalesce((select is_admin from public.profiles where id = (select auth.uid())), false) $$;
revoke execute on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;
drop function public.is_admin() cascade;
do $$ declare t text; begin
  foreach t in array array['floors','locations','links','offices','resources','events','staff','qr_codes'] loop
    execute format('create policy "admin insert %1$s" on %1$s for insert to authenticated with check (private.is_admin())', t);
    execute format('create policy "admin update %1$s" on %1$s for update to authenticated using (private.is_admin()) with check (private.is_admin())', t);
    execute format('create policy "admin delete %1$s" on %1$s for delete to authenticated using (private.is_admin())', t);
  end loop; end $$;
create policy "read active qr" on qr_codes for select using (active or private.is_admin());
create policy "admin reads feedback" on feedback for select to authenticated using (private.is_admin());
create policy "admin updates feedback" on feedback for update to authenticated using (private.is_admin()) with check (private.is_admin());
drop policy "read own profile" on profiles;
create policy "read own profile" on profiles for select to authenticated using (id = (select auth.uid()));
