-- Amethyst CMS seed data (sample content only — section 10 of the brief)
-- Run after supabase/schema.sql.
-- Explicit UUIDs keep foreign keys consistent across statements.

-- ---- Locations (section 2) ------------------------------------------------

insert into locations (id, name, address, opens_at, closes_at, phone, sort_order) values
  ('11111111-1111-1111-1111-111111111001', 'Wild Garden', 'Whites Road, Royapettah, Chennai 600 014', '10:00', '23:30', '+91 44 0000 0001', 1),
  ('11111111-1111-1111-1111-111111111002', 'Upstairs', 'Whites Road, Royapettah, Chennai 600 014', '11:00', '19:30', '+91 44 0000 0002', 2),
  ('11111111-1111-1111-1111-111111111003', 'Bloom', 'Whites Road, Royapettah, Chennai 600 014', '09:00', '19:30', '+91 44 0000 0003', 3);

-- ---- Menu categories ------------------------------------------------------

insert into menu_categories (id, name, sort_order) values
  ('22222222-2222-2222-2222-222222222001', 'Small Plates', 1),
  ('22222222-2222-2222-2222-222222222002', 'Mains', 2),
  ('22222222-2222-2222-2222-222222222003', 'Desserts', 3),
  ('22222222-2222-2222-2222-222222222004', 'Coffee and Coolers', 4);

-- ---- Menu items (3 per category; >= 4 vegan; 1 sold out) ------------------

insert into menu_items (id, category_id, name, description, price, image_path, image_alt, is_veg, is_vegan, is_available, status, sort_order) values
  ('33333333-3333-3333-3333-333333333001', '22222222-2222-2222-2222-222222222001', 'Crispy Lotus Root', 'Lightly fried lotus root with tamarind glaze.', 290.00, 'https://images.unsplash.com/photo-1601070437308-a5a43cd6311e?q=80&w=800&auto=format&fit=crop', 'Crispy lotus root slices', true, true, true, 'published', 1),
  ('33333333-3333-3333-3333-333333333002', '22222222-2222-2222-2222-222222222001', 'Spiced Peanut Tofu', 'Crispy tofu with roasted peanut crumble.', 340.00, 'https://images.unsplash.com/photo-1625820489030-28ce99e8a233?q=80&w=800&auto=format&fit=crop', 'Spiced peanut tofu dish', true, true, true, 'published', 2),
  ('33333333-3333-3333-3333-333333333003', '22222222-2222-2222-2222-222222222001', 'Garden Bruschetta', 'Heirloom tomatoes on sourdough with basil oil.', 320.00, 'https://images.unsplash.com/photo-1572666639248-3077c26f7109?q=80&w=800&auto=format&fit=crop', 'Garden bruschetta on sourdough', true, false, true, 'published', 3),

  ('33333333-3333-3333-3333-333333333004', '22222222-2222-2222-2222-222222222002', 'Wild Mushroom Risotto', 'Creamy risotto with foraged mushrooms.', 480.00, 'https://images.unsplash.com/photo-1477140313713-6097f03bbe3e?q=80&w=800&auto=format&fit=crop', 'Wild mushroom risotto', true, true, true, 'published', 1),
  ('33333333-3333-3333-3333-333333333005', '22222222-2222-2222-2222-222222222002', 'Chennai Curry', 'Coconut curry with seasonal vegetables.', 460.00, 'https://images.unsplash.com/photo-1603894564370-369668057710?q=80&w=800&auto=format&fit=crop', 'Chennai coconut curry', true, false, true, 'published', 2),
  ('33333333-3333-3333-3333-333333333006', '22222222-2222-2222-2222-222222222002', 'Sold Out Special', 'A dish no longer available today.', 520.00, 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop', 'Sold out special dish', true, false, false, 'published', 3),

  ('33333333-3333-3333-3333-333333333007', '22222222-2222-2222-2222-222222222003', 'Amethyst Tart', 'Dark chocolate tart with amethyst salt.', 260.00, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop', 'Amethyst dark chocolate tart', true, true, true, 'published', 1),
  ('33333333-3333-3333-3333-333333333008', '22222222-2222-2222-2222-222222222003', 'Cardamom Panna Cotta', 'Silken panna cotta with cardamom syrup.', 240.00, 'https://images.unsplash.com/photo-1625550392298-f87732f611e8?q=80&w=800&auto=format&fit=crop', 'Cardamom panna cotta', true, false, true, 'published', 2),
  ('33333333-3333-3333-3333-333333333009', '22222222-2222-2222-2222-222222222003', 'Honey Fig Parfait', 'Layered fig and yoghurt parfait with honey.', 250.00, 'https://images.unsplash.com/photo-1595884612627-85b0f283f1e3?q=80&w=800&auto=format&fit=crop', 'Honey fig parfait', true, false, true, 'published', 3),

  ('33333333-3333-3333-3333-333333333010', '22222222-2222-2222-2222-222222222004', 'Filter Coffee', 'South Indian filter coffee.', 120.00, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop', 'Steaming filter coffee', true, true, true, 'published', 1),
  ('33333333-3333-3333-3333-333333333011', '22222222-2222-2222-2222-222222222004', 'Iced Jasmine Tea', 'Chilled jasmine tea with lemon.', 140.00, 'https://images.unsplash.com/photo-1557846238-21762b1b4f83?q=80&w=800&auto=format&fit=crop', 'Iced jasmine tea with lemon', true, true, true, 'published', 2),
  ('33333333-3333-3333-3333-333333333012', '22222222-2222-2222-2222-222222222004', 'Mango Lassi', 'Creamy mango yoghurt drink.', 160.00, 'https://images.unsplash.com/photo-1597246050263-b2e244e6a94f?q=80&w=800&auto=format&fit=crop', 'Mango lassi in a glass', true, false, true, 'published', 3);

-- ---- Daily special: one dated today ---------------------------------------

insert into daily_specials (menu_item_id, special_date, note) values
  ('33333333-3333-3333-3333-333333333001', '2026-12-25', "Today's garden highlight.");

-- ---- Collections (3) ------------------------------------------------------

insert into collections (id, slug, title, designer, season, story, images, status) values
  ('44444444-4444-4444-4444-444444444001', 'monsoon-garden', 'Monsoon Garden', 'A. Rao', 'Monsoon', '{"intro": "A quiet collection inspired by the first rains.", "details": "Hand-blocked cottons in leaf and ink tones."}', '["https://images.unsplash.com/photo-1590479487770-65487b2e23f3?q=80&w=800&auto=format&fit=crop"]', 'published'),
  ('44444444-4444-4444-4444-444444444002', 'amber-hour', 'Amber Hour', 'S. Mehta', 'Autumn', '{"intro": "Golden-hour pieces for evening gatherings.", "details": "Terracotta and sand hues, soft linens."}', '["https://images.unsplash.com/photo-1520975700491-e9449a14570f?q=80&w=800&auto=format&fit=crop"]', 'published'),
  ('44444444-4444-4444-4444-444444444003', 'draft-collection', 'Unseen Studio', 'Draft Designer', 'Draft', '{"intro": "A draft collection not yet ready for the floor."}', '["https://images.unsplash.com/photo-1515886657613-9f3525b0c894?q=80&w=800&auto=format&fit=crop"]', 'draft');

-- ---- Bouquets (4) ---------------------------------------------------------

insert into bouquets (id, name, occasion, starting_price, image_path, image_alt, status) values
  ('55555555-5555-5555-5555-555555555001', 'Garden Posy', 'Birthday', 650.00, 'https://images.unsplash.com/photo-1583451540662-ad07d273e3bf?q=80&w=800&auto=format&fit=crop', 'Small garden posy bouquet', 'published'),
  ('55555555-5555-5555-5555-555555555002', 'Wedding Cascade', 'Wedding', 2500.00, 'https://images.unsplash.com/photo-1533834223268-3e3a081772bc?q=80&w=800&auto=format&fit=crop', 'Cascading wedding bouquet', 'published'),
  ('55555555-5555-5555-5555-555555555003', 'Condolence Sheaf', 'Sympathy', 900.00, 'https://images.unsplash.com/photo-1602650117293-806c1598fb4b?q=80&w=800&auto=format&fit=crop', 'White condolence sheaf', 'published'),
  ('55555555-5555-5555-5555-555555555004', 'Draft Bouquet', 'Draft', 400.00, 'https://images.unsplash.com/photo-1575437763743-a57000777204?q=80&w=800&auto=format&fit=crop', 'Draft bouquet image', 'draft');

-- ---- Events (2 upcoming, 1 past, 1 fully booked) --------------------------

insert into events (id, slug, title, description, starts_at, ends_at, seats, poster_path, poster_alt, status) values
  ('66666666-6666-6666-6666-666666666001', 'floral-workshop', 'Floral Arrangement Workshop', '{"intro": "Learn to arrange seasonal flowers.", "details": "All materials provided. Take your bouquet home."}', '2027-01-15T10:00:00+05:30', '2027-01-15T13:00:00+05:30', 12, 'https://images.unsplash.com/photo-1574809688098-30c0b7e6c5c6?q=80&w=800&auto=format&fit=crop', 'Floral arrangement workshop', 'published'),
  ('66666666-6666-6666-6666-666666666002', 'garden-dinner', 'Garden Dinner', '{"intro": "An evening dinner under the trees.", "details": "Four-course menu from the Wild Garden kitchen."}', '2027-01-22T19:00:00+05:30', '2027-01-22T22:00:00+05:30', 20, 'https://images.unsplash.com/photo-1517248292646-233a8305820c?q=80&w=800&auto=format&fit=crop', 'Garden dinner under trees', 'published'),
  ('66666666-6666-6666-6666-666666666003', 'past-talk', 'Past Garden Talk', '{"intro": "A talk that already happened.", "details": "Archived for reference."}', '2026-11-01T11:00:00+05:30', '2026-11-01T12:00:00+05:30', 15, 'https://images.unsplash.com/photo-1504234444204-7bc5bc22231d?q=80&w=800&auto=format&fit=crop', 'Past garden talk', 'published'),
  ('66666666-6666-6666-6666-666666666004', 'fully-booked-event', 'Fully Booked Brunch', '{"intro": "This brunch is fully booked.", "details": "No seats remaining."}', '2027-02-01T11:00:00+05:30', '2027-02-01T14:00:00+05:30', 8, 'https://images.unsplash.com/photo-1533138243774-840700659f06?q=80&w=800&auto=format&fit=crop', 'Fully booked brunch', 'published');

-- Fully booked: fill all 8 seats with a confirmed registration.
insert into enquiries (id, type, name, contact, event_id, preferred_at, guests, message, status, created_at) values
  ('77777777-7777-7777-7777-777777777001', 'event', 'Demo Guest', '+91 44 0000 0099', '66666666-6666-6666-6666-666666666004', '2027-02-01T11:00:00+05:30', 8, 'Demo registration to fill the event.', 'confirmed', '2026-12-25T09:00:00+05:30');

-- ---- Journal posts (3) ----------------------------------------------------

insert into journal_posts (id, slug, title, cover_path, cover_alt, body, author, published_at, status) values
  ('88888888-8888-8888-8888-888888888001', 'first-rain', 'First Rain in the Garden', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop', 'Rain on garden leaves', '{"type": "doc", "content": []}', 'Garden Editor', '2026-12-20T09:00:00+05:30', 'published'),
  ('88888888-8888-8888-8888-888888888002', 'bloom-opening', 'Bloom Opens Its Doors', 'https://images.unsplash.com/photo-1601651625550-5929e55f1680?q=80&w=800&auto=format&fit=crop', 'Bloom flower shop entrance', '{"type": "doc", "content": []}', 'Shopkeeper', '2026-12-18T09:00:00+05:30', 'published'),
  ('88888888-8888-8888-8888-888888888003', 'draft-post', 'A Draft Story', 'https://images.unsplash.com/photo-1544964354-f4a84bcae12f?q=80&w=800&auto=format&fit=crop', 'Draft cover image', '{"type": "doc", "content": []}', 'Draft Author', null, 'draft');
