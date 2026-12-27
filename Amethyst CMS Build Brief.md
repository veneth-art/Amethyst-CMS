# Amethyst CMS: Build Brief

**Project:** "Amethyst: one garden, many stories"
**Type:** Unofficial portfolio concept by Veneth Studio. Not affiliated with Amethyst, Chennai.
**Goal:** A luxury website plus a custom CMS, so staff can update the café, boutique, flowers and events without a developer.

---

## 0. Instructions for the AI coding tool

- Read this whole file before writing code.
- Build one phase at a time (section 11). Stop after each phase and show what works.
- Do not invent facts about Amethyst. All prices, dishes, events and people are **sample content**.
- All public content comes from the database. No hardcoded menu or event text.
- Do not copy the Amethyst logo or photos. Use a plain text wordmark and your own or licensed images.

## 1. Legal and safety rules

- Show this in the footer of every page: "Unofficial design concept. Not affiliated with Amethyst."
- Add `noindex, nofollow` to every page.
- Use a neutral demo URL, such as a `vercel.app` subdomain that includes "concept".
- Forms save to the demo database only. Above each submit button show: "Demo form. No booking or order is made. Please do not enter real personal details."
- No payments.

## 2. Reference facts

Taken from amethystchennai.com on 25 Dec 2026. Check again before publishing.

| Item | Detail |
|---|---|
| Spaces | Wild Garden (café), Upstairs (boutique), Bloom (flower shop) |
| Address | Whites Road, Royapettah, Chennai 600 014 |
| Wild Garden | 10:00 am to 11:30 pm, daily |
| Upstairs | 11:00 am to 7:30 pm, daily |
| Bloom | 9:00 am to 7:30 pm, daily |

## 3. Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router), TypeScript |
| Styling | Tailwind CSS |
| Database, login, images | Supabase (Postgres, Auth, Storage) |
| Forms and validation | Server Actions with Zod |
| Rich text | Tiptap, stored as JSON |
| Hosting | Vercel |

Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never expose a secret key to the browser.

## 4. Design direction

**Mood:** an editorial garden journal. Calm, warm, lots of space. No template look.

| Token | Value | Use |
|---|---|---|
| `ivory` | `#F5F1E8` | Page background |
| `ink` | `#1F241F` | Text |
| `leaf` | `#2F4A38` | Primary buttons, dark sections |
| `amethyst` | `#5B3E6B` | Accent, links |
| `terracotta` | `#B4603F` | Tags such as "Sold out" |
| `sand` | `#DDD3C0` | Borders, dividers |

- **Headings:** Cormorant Garamond
- **Body and UI:** DM Sans
- **Layout:** 12-column grid, asymmetric image and text pairs, thin rules instead of boxed cards
- **Motion:** slow fades and gentle image reveals. Respect `prefers-reduced-motion`.
- **Accessibility:** WCAG AA contrast, keyboard friendly, alt text required on every image
- **Admin UI:** plain and fast. Same colours, but no decorative motion.

## 5. Public pages

| Route | Sections |
|---|---|
| `/` | Hero, today's special, three spaces, next event, latest journal, visit strip |
| `/wild-garden` | Intro, category tabs, veg and vegan filters, menu list, table request form |
| `/upstairs` | Collections grid |
| `/upstairs/[slug]` | Collection story and gallery |
| `/bloom` | Bouquets with starting price, flower enquiry form |
| `/events` | Upcoming events, archive of past events |
| `/events/[slug]` | Poster, details, seats left, registration form |
| `/journal` | Story list |
| `/journal/[slug]` | Article |
| `/visit` | Address, hours, phone, map |

Every list needs an empty state, for example "No events planned yet."

## 6. Database

```sql
create type user_role as enum ('owner', 'cafe_manager', 'events_editor');
create type publish_status as enum ('draft', 'published');
create type enquiry_type as enum ('table', 'flower', 'event');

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
```

## 7. Roles and security

| Content | Owner | Café manager | Events editor | Public |
|---|---|---|---|---|
| Menu and specials | Edit | Edit | None | Read published |
| Collections, bouquets, locations | Edit | None | None | Read published |
| Events and journal | Edit | None | Edit | Read published |
| Table enquiries | Edit | Edit | None | Create only |
| Flower enquiries | Edit | None | None | Create only |
| Event registrations | Edit | None | Edit | Create only |
| Users | Edit | None | None | None |

- Turn on Row Level Security for **every** table and enforce this matrix there, not only in the UI.
- Menu categories follow the menu rules. A special is public only if its menu item is published. Locations have no draft state, so the public can read all of them.
- Public enquiry inserts must have `status = 'new'`.
- Disable public sign-up. Create the three demo users by hand.
- Nobody can change their own role.
- Protect `/admin` with a server-side session check.
- Storage: public read, staff upload only, images only, 5 MB maximum.
- "Seats left" is `seats` minus guests on confirmed registrations. Expose it through a `security definer` function that returns only a number, because the public cannot read enquiries.
- Add a hidden honeypot field to each public form.

## 8. Admin dashboard

| Route | What it does |
|---|---|
| `/admin/login` | Email and password |
| `/admin` | New enquiries, sold-out items, next event, drafts |
| `/admin/menu` | List, search, reorder, one-tap sold-out switch |
| `/admin/specials` | Pick a dish and date |
| `/admin/collections` | Create and edit with gallery upload |
| `/admin/bouquets` | Create and edit |
| `/admin/events` | Create and edit, see registrations |
| `/admin/journal` | Rich text editor |
| `/admin/locations` | Hours and contact details |
| `/admin/inbox` | Filter enquiries, mark confirmed or closed |

Every editor needs: **Save draft**, **Preview**, **Publish**, a delete confirmation, clear error messages and a success message. The sidebar shows only what the user's role allows. The admin must work well on a phone.

## 9. Behaviour rules

1. After publish, call `revalidatePath` for every page that shows that content.
2. A dish with `is_available = false` shows a "Sold out" tag.
3. Today's special uses the date in `Asia/Kolkata`. Hide the section if there is none.
4. Events whose `ends_at` has passed move to the archive automatically, and registration closes.
5. A full event shows "Fully booked". Block confirmation if it would exceed capacity.
6. Time-based pages must not stay cached forever. Revalidate at least every 60 seconds.
7. Preview shows drafts to logged-in staff only.

## 10. Sample content

- **Categories:** Small Plates, Mains, Desserts, Coffee and Coolers
- **Dishes:** 3 per category, including at least 4 vegan items and 1 sold out
- **Special:** one dated today
- **Collections:** 3
- **Bouquets:** 4
- **Events:** 2 upcoming, 1 past, 1 fully booked
- **Journal:** 3 short original posts
- **Locations:** Wild Garden, Upstairs, Bloom (section 2)

## 11. Build phases

| Phase | Build | Done when |
|---|---|---|
| 1 | Project setup, design tokens, layout, footer notice | Home shell looks right on phone and desktop |
| 2 | Schema, security rules, seed data | A logged-out visitor cannot read drafts or enquiries |
| 3 | Public pages reading from the database | Every route in section 5 works |
| 4 | Login, roles, menu and specials admin | A price change appears on the live site |
| 5 | Remaining editors, uploads, preview | Each collection can be created and published |
| 6 | Forms and inbox | A request reaches the right role only |
| 7 | Polish, accessibility, performance, deploy | Section 12 passes |

**First prompt to paste:** "Read this brief fully. Summarise your plan, then build Phase 1 only."

## 12. Final checklist

- [ ] Each role sees and edits only what section 7 allows
- [ ] Price, sold-out and publish changes show on the public site
- [ ] Drafts are invisible when logged out
- [ ] Past and full events refuse registration
- [ ] No horizontal scroll at 375 px width
- [ ] All images have alt text
- [ ] Concept notice and `noindex` are on every page
- [ ] No secret keys in the code or repository

## 13. Portfolio case study

1. **Problem:** many kinds of content, one small team
2. **Idea:** one dashboard for three spaces
3. **Sitemap and content model**
4. **Mockups:** website on MacBook Pro 16, mobile on iPhone 17 Pro Max
5. **30-second recording:** change a price, publish, refresh the site
6. **Role demo:** show what each user can access
7. **Label:** "Unofficial concept, sample content"
