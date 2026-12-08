-- Nexora Student Community — Supabase PostgreSQL Schema & Row-Level Security
-- Safe to re-run in your Supabase Project -> SQL Editor.

-- 1. User Profiles (linked 1:1 to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  college_name text not null default '',
  year_of_study text not null default '1st Year Undergraduate',
  interests text not null default 'Technical Workshops & Hackathons',
  motivation text not null default '',
  role text not null default 'member' check (role in ('member', 'organizer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically create a profile row when a new user registers via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, college_name, year_of_study)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'college_name', ''),
    coalesce(new.raw_user_meta_data->>'year_of_study', '1st Year Undergraduate')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Student Memberships
create table if not exists public.student_memberships (
  id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  college_name text not null,
  year_of_study text not null,
  interests text not null,
  motivation text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'approved', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.student_memberships enable row level security;

drop policy if exists "Anyone or authenticated user can submit membership" on public.student_memberships;
create policy "Anyone or authenticated user can submit membership"
  on public.student_memberships for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view their own memberships" on public.student_memberships;
create policy "Users can view their own memberships"
  on public.student_memberships for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'organizer'
    )
  );

-- 3. Event Registrations
create table if not exists public.event_registrations (
  id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  event_id text not null,
  event_title text not null,
  full_name text not null,
  email text not null,
  college_name text not null,
  notes text not null default '',
  status text not null default 'registered' check (status in ('registered', 'reviewed', 'approved', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.event_registrations enable row level security;

drop policy if exists "Anyone or authenticated user can register for events" on public.event_registrations;
create policy "Anyone or authenticated user can register for events"
  on public.event_registrations for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view their own event registrations" on public.event_registrations;
create policy "Users can view their own event registrations"
  on public.event_registrations for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'organizer'
    )
  );

-- 4. Community Enquiries
create table if not exists public.community_enquiries (
  id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  college_or_org text not null default '',
  enquiry_type text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'approved', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.community_enquiries enable row level security;

drop policy if exists "Anyone or authenticated user can submit enquiries" on public.community_enquiries;
create policy "Anyone or authenticated user can submit enquiries"
  on public.community_enquiries for insert
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can view their own enquiries" on public.community_enquiries;
create policy "Users can view their own enquiries"
  on public.community_enquiries for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'organizer'
    )
  );
