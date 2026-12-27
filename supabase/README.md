# Amethyst CMS — Database setup

This folder contains the SQL for Phase 2 of the build brief:
- `schema.sql` — tables, enums, indexes, Row Level Security policies, and the `event_seats_left` security-definer function.
- `seed.sql` — sample content (categories, dishes, special, collections, bouquets, events, journal, locations).

## 1. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `Project Settings > API` values into `.env.local` (see `.env.example`).
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (anon key — safe in the browser)
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only — never commit or expose)

## 2. Run the schema

In the Supabase SQL Editor, run `supabase/schema.sql` in full. This:

- Creates the enums `user_role`, `publish_status`, `enquiry_type`.
- Creates all tables from brief section 6.
- Enables Row Level Security on every table and enforces the section 7 role matrix.
- Creates `event_seats_left(p_event_id)` — a security-definer function returning only a number (public cannot read enquiries).

## 3. Seed sample content

Run `supabase/seed.sql` in the SQL Editor. This loads the section 10 sample content:
- 4 menu categories, 12 dishes (≥ 4 vegan, 1 sold out), 1 daily special dated today.
- 3 collections, 4 bouquets, 4 events (2 upcoming, 1 past, 1 fully booked), 3 journal posts (1 draft), 3 locations.

## 4. Create demo users (by hand)

Disable public sign-up in Supabase Auth > Settings. Create the three demo users manually in the Auth dashboard, then insert matching `profiles` rows:

| Email | Role |
|---|---|
| owner@amethyst.example | owner |
| cafe@amethyst.example | cafe_manager |
| events@amethyst.example | events_editor |

Use the same passwords for all three in the demo. Nobody can change their own role (enforced by RLS).

## 5. Storage (images)

Create a public `images` bucket. Storage rules:
- Public read.
- Staff upload only (authenticated), images only, 5 MB maximum.

## Security notes

- Logged-out visitors can only read `status = 'published'` rows and `locations`.
- Enquiries are insert-only for the public, with `status = 'new'` enforced.
- `profiles.role` cannot be changed by the user themselves.
- `/admin` is protected by `src/middleware.ts` server-session check.
