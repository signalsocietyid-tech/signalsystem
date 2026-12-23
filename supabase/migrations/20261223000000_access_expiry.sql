-- =====================================================================
-- Signal System — demo and time-limited accounts
--   profiles.access_expires_at: null = permanent. Once it passes, the account
--     loses all access at once, even if the person is still signed in.
--   profiles.is_demo: may sign in, but gets no access to any business record.
--     The app shows it a fictional sample workspace (assets/js/demo.js).
-- Both work through my_role(): it returns null, so every role-based policy
-- denies. Only an admin can change either value.
-- =====================================================================
alter table public.profiles
  add column access_expires_at timestamptz,
  add column is_demo boolean not null default false;

create or replace function app.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles
   where id = auth.uid() and not is_demo and (access_expires_at is null or access_expires_at > now())
$$;

-- demo accounts have no role, but the app still needs to read who signed in
create policy "read own profile" on public.profiles for select to authenticated using (id = auth.uid());

create or replace function app.guard_profile() returns trigger language plpgsql as $$
begin
  if auth.uid() is not null and app.my_role() is distinct from 'admin' then
    if new.role is distinct from old.role then
      raise exception 'Only an admin can change roles' using errcode = '42501';
    end if;
    if (new.access_expires_at, new.is_demo) is distinct from (old.access_expires_at, old.is_demo) then
      raise exception 'Only an admin can change account access' using errcode = '42501';
    end if;
  end if;
  return new;
end $$;
