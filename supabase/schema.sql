-- Amethyst CMS database schema
-- Mirrors section 6 of the Amethyst CMS Build Brief.
-- Run this against a Supabase Postgres project.

-- ============================================================
-- Enums
-- ============================================================

create type user_role as enum ('owner', 'cafe_manager', 'events_editor');

create type publish_status as enum ('draft', 'published');

create type enquiry_type as enum ('table', 'flower', 'event');

-- ============================================================
-- Core tables
-- ============================================================

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  role user_role not null
);

create table menu_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order int not null default 0
);

create table menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references menu_categories,
  name text not null,
  description text,
  price numeric(8,2) not null check (price >= 0),
  image_path text,
  image_alt text,
  is_veg boolean not null default true,
  is_vegan boolean not null default false,
  is_available boolean not null default true,
  status publish_status not null default 'draft',
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

create table daily_specials (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references menu_items on delete cascade,
  special_date date not null,
  note text,
  unique (menu_item_id, special_date)
);

create table collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  designer text,
  season text,
  story jsonb,
  images jsonb not null default '[]',
  status publish_status not null default 'draft'
);

create table bouquets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  occasion text,
  starting_price numeric(8,2) check (starting_price >= 0),
  image_path text,
  image_alt text,
  status publish_status not null default 'draft'
);

create table events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description jsonb,
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at),
  seats int not null check (seats >= 0),
  poster_path text,
  poster_alt text,
  status publish_status not null default 'draft'
);

create table journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  cover_path text,
  cover_alt text,
  body jsonb,
  author text,
  published_at timestamptz,
  status publish_status not null default 'draft'
);

create table locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  opens_at time not null,
  closes_at time not null,
  phone text,
  sort_order int not null default 0
);

create table enquiries (
  id uuid primary key default gen_random_uuid(),
  type enquiry_type not null,
  name text not null,
  contact text not null,
  event_id uuid references events,
  preferred_at timestamptz,
  guests int check (guests between 1 and 20),
  message text check (char_length(message) <= 1000),
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'closed')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- Indexes for common lookups
-- ============================================================

create index idx_menu_items_category on menu_items(category_id);
create index idx_menu_items_status on menu_items(status);
create index idx_menu_items_available on menu_items(is_available);
create index idx_daily_specials_date on daily_specials(special_date);
create index idx_collections_slug on collections(slug);
create index idx_collections_status on collections(status);
create index idx_bouquets_status on bouquets(status);
create index idx_events_slug on events(slug);
create index idx_events_status on events(status);
create index idx_events_starts_at on events(starts_at);
create index idx_journal_posts_slug on journal_posts(slug);
create index idx_journal_posts_status on journal_posts(status);
create index idx_enquiries_type on enquiries(type);
create index idx_enquiries_status on enquiries(status);
create index idx_enquiries_created_at on enquiries(created_at);

-- ============================================================
-- Row Level Security
-- Enable RLS on every table (section 7: enforce the matrix here,
-- not only in the UI).
-- ============================================================

alter table profiles enable row level security;
alter table menu_categories enable row level security;
alter table menu_items enable row level security;
alter table daily_specials enable row level security;
alter table collections enable row level security;
alter table bouquets enable row level security;
alter table events enable row level security;
alter table journal_posts enable row level security;
alter table locations enable row level security;
alter table enquiries enable row level security;

-- ============================================================
-- Helper: current user's profile role (null when logged out)
-- ============================================================

create or replace function current_user_role()
returns user_role
language sql
stable
as $$
  select role from profiles where id = auth.uid();
$$;

-- ============================================================
-- RLS policies — profiles
-- ============================================================

-- Public can read profiles (needed to display authors); staff manage.
create policy "Public can read profiles"
  on profiles for select
  to authenticated, anon
  using (true);

create policy "Staff can manage profiles"
  on profiles for all
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Nobody can change their own role (section 7).
create policy "No one can change their own role"
  on profiles for update
  to authenticated
  using (true)
  with check (
    (select role from profiles where id = old.id) = new.role
  );

-- ============================================================
-- RLS policies — menu categories (follow menu rules)
-- ============================================================

create policy "Public can read menu categories"
  on menu_categories for select
  to authenticated, anon
  using (true);

create policy "Staff can manage menu categories"
  on menu_categories for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  );

-- ============================================================
-- RLS policies — menu items
-- Public: read published only. Staff (owner, cafe_manager): edit.
-- ============================================================

create policy "Public can read published menu items"
  on menu_items for select
  to authenticated, anon
  using (status = 'published');

create policy "Staff can manage menu items"
  on menu_items for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  );

-- ============================================================
-- RLS policies — daily specials
-- Public: read only if the linked menu item is published.
-- Staff (owner, cafe_manager): edit.
-- ============================================================

create policy "Public can read published daily specials"
  on daily_specials for select
  to authenticated, anon
  using (
    exists (
      select 1 from menu_items
      where menu_items.id = daily_specials.menu_item_id
        and menu_items.status = 'published'
    )
  );

create policy "Staff can manage daily specials"
  on daily_specials for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager')
  );

-- ============================================================
-- RLS policies — collections, bouquets, locations
-- Public: read published. Owner only: edit.
-- ============================================================

create policy "Public can read published collections"
  on collections for select
  to authenticated, anon
  using (status = 'published');

create policy "Owner can manage collections"
  on collections for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) = 'owner'
  )
  with check (
    (select role from profiles where id = auth.uid()) = 'owner'
  );

create policy "Public can read published bouquets"
  on bouquets for select
  to authenticated, anon
  using (status = 'published');

create policy "Owner can manage bouquets"
  on bouquets for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) = 'owner'
  )
  with check (
    (select role from profiles where id = auth.uid()) = 'owner'
  );

-- Locations have no draft state: public can read all of them.
create policy "Public can read all locations"
  on locations for select
  to authenticated, anon
  using (true);

create policy "Owner can manage locations"
  on locations for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) = 'owner'
  )
  with check (
    (select role from profiles where id = auth.uid()) = 'owner'
  );

-- ============================================================
-- RLS policies — events and journal
-- Public: read published. Owner and events_editor: edit.
-- ============================================================

create policy "Public can read published events"
  on events for select
  to authenticated, anon
  using (status = 'published');

create policy "Staff can manage events"
  on events for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'events_editor')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'events_editor')
  );

create policy "Public can read published journal posts"
  on journal_posts for select
  to authenticated, anon
  using (status = 'published');

create policy "Staff can manage journal posts"
  on journal_posts for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'events_editor')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'events_editor')
  );

-- ============================================================
-- RLS policies — enquiries
-- Public: create only (status forced to 'new'). Staff read/edit.
-- ============================================================

create policy "Public can create enquiries"
  on enquiries for insert
  to authenticated, anon
  with check (status = 'new');

create policy "Staff can manage enquiries"
  on enquiries for all
  to authenticated
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager', 'events_editor')
  )
  with check (
    (select role from profiles where id = auth.uid()) in ('owner', 'cafe_manager', 'events_editor')
  );

-- ============================================================
-- Seats-left function (security definer)
-- Public cannot read enquiries, so expose only a number.
-- seats_left = seats - guests on confirmed registrations.
-- ============================================================

create or replace function event_seats_left(p_event_id uuid)
returns int
language sql
stable
security definer
as $$
  select coalesce(
    (select e.seats - coalesce(sum(q.guests), 0)
     from events e
     left join enquiries q on q.event_id = e.id and q.status = 'confirmed'
     where e.id = p_event_id
     group by e.seats), 0
  );
$$;

-- ============================================================
-- Storage: public images bucket
-- Public read, staff upload only, images only, 5 MB maximum.
-- ============================================================

-- Create the public images bucket (run once; idempotent via on_conflict).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'images',
  'images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Storage object policies (separate from Postgres RLS).

-- Public can read any image in the bucket.
create policy "Public can read images"
  on storage.objects for select
  to authenticated, anon
  using (bucket_id = 'images');

-- Authenticated staff can upload images.
create policy "Staff can upload images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'images');

-- Staff can update/delete their own uploads.
create policy "Staff can update own images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'images' and auth.uid() = owner)
  with check (bucket_id = 'images' and auth.uid() = owner);

create policy "Staff can delete own images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'images' and auth.uid() = owner);

