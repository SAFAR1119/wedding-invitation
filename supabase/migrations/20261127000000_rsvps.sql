-- Run this once in Supabase: Dashboard → SQL Editor → paste → Run.

-- 1) FIX: guest pages read invitations with the server's secret key
--    (service_role), which currently has no permission on the table
--    ("permission denied for table invitations" → every guest link 500s).
grant select, insert, update, delete on public.invitations to service_role;

-- 2) RSVP answers from guests (one row per invitation + event).

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  event_id text not null,
  attending boolean not null,
  updated_at timestamptz not null default now(),
  unique (invitation_id, event_id)
);

alter table public.rsvps enable row level security;

-- Guests write through the server (secret key), so no public insert policy.
-- Signed-in admins can read the answers for invitations they created.
drop policy if exists "Admins read their guests' rsvps" on public.rsvps;
create policy "Admins read their guests' rsvps"
  on public.rsvps for select
  to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id
        and i.created_by = (select auth.uid())
    )
  );

grant select, insert, update, delete on public.rsvps to service_role;
grant select on public.rsvps to authenticated;
