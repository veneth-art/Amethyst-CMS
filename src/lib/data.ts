import { createClient } from "@/lib/supabase/server"
import type { Database } from "@/types/database"
import { getProfile } from "@/lib/auth"

/**
 * When preview is true, logged-in staff can see drafts too (rule 7:
 * Preview shows drafts to logged-in staff only).
 */
export async function canPreview(): Promise<boolean> {
  const profile = await getProfile()
  return Boolean(profile)
}

export type Location = Database["public"]["Tables"]["locations"]["Row"]
export type MenuCategory = Database["public"]["Tables"]["menu_categories"]["Row"]
export type MenuItem = Database["public"]["Tables"]["menu_items"]["Row"]
export type DailySpecial = Database["public"]["Tables"]["daily_specials"]["Row"]
export type Event = Database["public"]["Tables"]["events"]["Row"]
export type Collection = Database["public"]["Tables"]["collections"]["Row"]
export type Bouquet = Database["public"]["Tables"]["bouquets"]["Row"]
export type JournalPost = Database["public"]["Tables"]["journal_posts"]["Row"]
export type Enquiry = Database["public"]["Tables"]["enquiries"]["Row"]
export type EnquiryType = Database["public"]["Enums"]["enquiry_type"]
export type EnquiryStatus = "new" | "confirmed" | "closed"

// ---------- Locations (publicly readable, no draft state) ----------

export async function getLocations(): Promise<Location[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("locations")
    .select("*")
    .order("sort_order", { ascending: true })
  if (error) throw error
  return data ?? []
}

// ---------- Menu ----------

export async function getMenuCategories(): Promise<MenuCategory[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("menu_categories")
    .select("*")
    .order("sort_order", { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function getMenuItems(opts?: {
  categoryId?: string
  availableOnly?: boolean
  preview?: boolean
}): Promise<MenuItem[]> {
  const supabase = createClient()
  let query = supabase
    .from("menu_items")
    .select("*, menu_categories ( name )")
    .order("sort_order", { ascending: true })
  if (opts?.categoryId) {
    query = query.eq("category_id", opts.categoryId)
  }
  if (opts?.availableOnly) {
    query = query.eq("is_available", true)
  }
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query
  if (error) throw error
  return (data ?? []) as MenuItem[]
}

// ---------- Today's special (Asia/Kolkata date) ----------

export async function getTodaysSpecial(opts?: { preview?: boolean }) {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date())
  const supabase = createClient()
  let query = supabase
    .from("daily_specials")
    .select(
      `*, menu_items ( *, menu_categories ( name ) )`
    )
    .eq("special_date", today)
    .eq("menu_items.is_available", true)
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("menu_items.status", "published")
  }
  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ?? null
}

// ---------- Events ----------

export async function getEvents(opts?: {
  upcoming?: boolean
  preview?: boolean
}): Promise<Event[]> {
  const supabase = createClient()
  const now = new Date().toISOString()
  let query = supabase
    .from("events")
    .select("*")
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  if (opts?.upcoming) {
    // ends_at in the future => still upcoming / not archived
    query = query.gte("ends_at", now)
  } else {
    query = query.lt("ends_at", now)
  }
  query = query.order("starts_at", { ascending: true })
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getNextEvent(opts?: { preview?: boolean }): Promise<Event | null> {
  const events = await getEvents({ upcoming: true, preview: opts?.preview })
  return events[0] ?? null
}

export async function getEventSeatsLeft(eventId: string): Promise<number> {
  const supabase = createClient()
  const { data, error } = await supabase.rpc("event_seats_left", {
    p_event_id: eventId,
  })
  if (error) throw error
  return Number(data ?? 0)
}

export async function getEventBySlug(
  slug: string,
  opts?: { preview?: boolean }
): Promise<Event | null> {
  const supabase = createClient()
  let query = supabase
    .from("events")
    .select("*")
    .eq("slug", slug)
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ?? null
}

// ---------- Collections ----------

export async function getCollections(opts?: { preview?: boolean }): Promise<Collection[]> {
  const supabase = createClient()
  let query = supabase
    .from("collections")
    .select("*")
    .order("title", { ascending: true })
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getCollectionBySlug(
  slug: string,
  opts?: { preview?: boolean }
): Promise<Collection | null> {
  const supabase = createClient()
  let query = supabase
    .from("collections")
    .select("*")
    .eq("slug", slug)
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ?? null
}

// ---------- Bouquets ----------

export async function getBouquets(opts?: { preview?: boolean }): Promise<Bouquet[]> {
  const supabase = createClient()
  let query = supabase
    .from("bouquets")
    .select("*")
    .order("name", { ascending: true })
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

// ---------- Journal ----------

export async function getJournalPosts(opts?: { preview?: boolean }): Promise<JournalPost[]> {
  const supabase = createClient()
  let query = supabase
    .from("journal_posts")
    .select("*")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getJournalPostBySlug(
  slug: string,
  opts?: { preview?: boolean }
): Promise<JournalPost | null> {
  const supabase = createClient()
  let query = supabase
    .from("journal_posts")
    .select("*")
    .eq("slug", slug)
  if (!(opts?.preview && (await canPreview()))) {
    query = query.eq("status", "published")
  }
  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ?? null
}

// ---------- Dashboard stats ----------

export interface DashboardStats {
  newEnquiries: number
  soldOutItems: number
  draftItems: number
  nextEvent: Event | null
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = createClient()
  const now = new Date().toISOString()

  const [
    enquiriesResult,
    soldOutResult,
    draftsResult,
    eventsResult,
  ] = await Promise.all([
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("menu_items")
      .select("id", { count: "exact", head: true })
      .eq("is_available", false),
    supabase
      .from("menu_items")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),
    supabase
      .from("events")
      .select("*")
      .eq("status", "published")
      .gte("ends_at", now)
      .order("starts_at", { ascending: true })
      .limit(1)
      .maybeSingle(),
  ])

  if (enquiriesResult.error) throw enquiriesResult.error
  if (soldOutResult.error) throw soldOutResult.error
  if (draftsResult.error) throw draftsResult.error
  if (eventsResult.error) throw eventsResult.error

  return {
    newEnquiries: enquiriesResult.count ?? 0,
    soldOutItems: soldOutResult.count ?? 0,
    draftItems: draftsResult.count ?? 0,
    nextEvent: (eventsResult.data as Event | null) ?? null,
  }
}

// ---------- Admin: menu (all statuses) ----------

export interface MenuItemAdmin extends MenuItem {
  category_name: string | null
}

export async function getAdminMenuItems(): Promise<MenuItemAdmin[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("menu_items")
    .select("*, menu_categories ( name )")
    .order("sort_order", { ascending: true })
  if (error) throw error
  return (
    (data ?? []).map((item) => ({
      ...item,
      category_name: (
        item as unknown as { menu_categories?: { name: string | null } | null }
      ).menu_categories?.name ?? null,
    })) as MenuItemAdmin[]
  )
}

// ---------- Admin: daily specials ----------

export interface DailySpecialAdmin extends DailySpecial {
  menu_item_name: string | null
  category_name: string | null
}

export async function getAdminDailySpecials(): Promise<DailySpecialAdmin[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("daily_specials")
    .select("*, menu_items ( name, menu_categories ( name ) )")
    .order("special_date", { ascending: true })
  if (error) throw error
  return (
    (data ?? []).map((s) => ({
      ...s,
      menu_item_name: (
        s as unknown as { menu_items?: { name: string | null } | null }
      ).menu_items?.name ?? null,
      category_name: (
        s as unknown as {
          menu_items?: { menu_categories?: { name: string | null } | null } | null;
        }
      ).menu_items?.menu_categories?.name ?? null,
    })) as DailySpecialAdmin[]
  )
}

export async function getMenuItemsForSpecial(): Promise<
  Array<Pick<MenuItem, "id" | "name" | "category_id"> & {
    category_name: string | null
  }>
> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("menu_items")
    .select("id, name, category_id, menu_categories ( name )")
    .eq("status", "published")
    .eq("is_available", true)
    .order("name", { ascending: true })
  if (error) throw error
  return (
    (data ?? []).map((m) => ({
      id: m.id,
      name: m.name,
      category_id: m.category_id,
      category_name: (
        m as unknown as { menu_categories?: { name: string | null } | null }
      ).menu_categories?.name ?? null,
    })) as Array<Pick<MenuItem, "id" | "name" | "category_id"> & {
      category_name: string | null
    }>
  )
}

// ---------- Admin: collections (all statuses) ----------

export async function getAdminCollections(): Promise<Collection[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .order("title", { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createCollection(values: {
  slug: string
  title: string
  designer?: string | null
  season?: string | null
  story?: unknown
  images?: string[]
  status: "draft" | "published"
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("collections")
    .insert({
      slug: values.slug,
      title: values.title,
      designer: values.designer ?? null,
      season: values.season ?? null,
      story: values.story ?? null,
      images: values.images ?? [],
      status: values.status,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateCollection(
  id: string,
  values: Partial<{
    slug: string
    title: string
    designer: string | null
    season: string | null
    story: unknown
    images: string[]
    status: "draft" | "published"
  }>
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("collections")
    .update(values)
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteCollection(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from("collections").delete().eq("id", id)
  if (error) throw error
}

// ---------- Admin: bouquets (all statuses) ----------

export async function getAdminBouquets(): Promise<Bouquet[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("bouquets")
    .select("*")
    .order("name", { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createBouquet(values: {
  name: string
  occasion?: string | null
  starting_price?: number | null
  image_path?: string | null
  image_alt?: string | null
  status: "draft" | "published"
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("bouquets")
    .insert({
      name: values.name,
      occasion: values.occasion ?? null,
      starting_price: values.starting_price ?? null,
      image_path: values.image_path ?? null,
      image_alt: values.image_alt ?? null,
      status: values.status,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateBouquet(
  id: string,
  values: Partial<{
    name: string
    occasion: string | null
    starting_price: number | null
    image_path: string | null
    image_alt: string | null
    status: "draft" | "published"
  }>
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("bouquets")
    .update(values)
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteBouquet(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from("bouquets").delete().eq("id", id)
  if (error) throw error
}

// ---------- Admin: events (all statuses) ----------

export async function getAdminEvents(): Promise<Event[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("starts_at", { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createEvent(values: {
  slug: string
  title: string
  description?: unknown
  starts_at: string
  ends_at: string
  seats: number
  poster_path?: string | null
  poster_alt?: string | null
  status: "draft" | "published"
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("events")
    .insert({
      slug: values.slug,
      title: values.title,
      description: values.description ?? null,
      starts_at: values.starts_at,
      ends_at: values.ends_at,
      seats: values.seats,
      poster_path: values.poster_path ?? null,
      poster_alt: values.poster_alt ?? null,
      status: values.status,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateEvent(
  id: string,
  values: Partial<{
    slug: string
    title: string
    description: unknown
    starts_at: string
    ends_at: string
    seats: number
    poster_path: string | null
    poster_alt: string | null
    status: "draft" | "published"
  }>
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("events")
    .update(values)
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteEvent(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from("events").delete().eq("id", id)
  if (error) throw error
}

// ---------- Admin: event registrations ----------

export interface EventRegistration extends Enquiry {
  event_title: string | null
}

export async function getEventRegistrations(eventId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .eq("event_id", eventId)
    .eq("type", "event")
    .order("created_at", { ascending: false })
  if (error) throw error
  return data ?? []
}

// ---------- Admin: journal posts (all statuses) ----------

export async function getAdminJournalPosts(): Promise<JournalPost[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("journal_posts")
    .select("*")
    .order("published_at", { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createJournalPost(values: {
  slug: string
  title: string
  cover_path?: string | null
  cover_alt?: string | null
  body?: unknown
  author?: string | null
  published_at?: string | null
  status: "draft" | "published"
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("journal_posts")
    .insert({
      slug: values.slug,
      title: values.title,
      cover_path: values.cover_path ?? null,
      cover_alt: values.cover_alt ?? null,
      body: values.body ?? null,
      author: values.author ?? null,
      published_at:
        values.status === "published" && !values.published_at
          ? new Date().toISOString()
          : values.published_at ?? null,
      status: values.status,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateJournalPost(
  id: string,
  values: Partial<{
    slug: string
    title: string
    cover_path: string | null
    cover_alt: string | null
    body: unknown
    author: string | null
    published_at: string | null
    status: "draft" | "published"
  }>
) {
  const supabase = createClient()
  const updateValues: Record<string, unknown> = { ...values }
  if (
    values.status === "published" &&
    (!values.published_at || values.published_at === null)
  ) {
    updateValues.published_at = new Date().toISOString()
  }
  const { data, error } = await supabase
    .from("journal_posts")
    .update(updateValues)
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteJournalPost(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from("journal_posts").delete().eq("id", id)
  if (error) throw error
}

// ---------- Admin: locations ----------

export async function getAdminLocations(): Promise<Location[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("locations")
    .select("*")
    .order("sort_order", { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createLocation(values: {
  name: string
  address: string
  opens_at: string
  closes_at: string
  phone?: string | null
  sort_order?: number
}) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("locations")
    .insert({
      name: values.name,
      address: values.address,
      opens_at: values.opens_at,
      closes_at: values.closes_at,
      phone: values.phone ?? null,
      sort_order: values.sort_order ?? 0,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateLocation(
  id: string,
  values: Partial<{
    name: string
    address: string
    opens_at: string
    closes_at: string
    phone: string | null
    sort_order: number
  }>
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("locations")
    .update(values)
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteLocation(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from("locations").delete().eq("id", id)
  if (error) throw error
}

// ---------- Admin: inbox (enquiries) ----------

export interface EnquiryAdmin extends Enquiry {}

export async function getAdminEnquiries(opts?: {
  type?: EnquiryType | null
  status?: EnquiryStatus | null
}) {
  const supabase = createClient()
  let query = supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false })
  if (opts?.type) query = query.eq("type", opts.type)
  if (opts?.status) query = query.eq("status", opts.status)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("enquiries")
    .update({ status })
    .eq("id", id)
    .select()
    .single()
  if (error) throw error
  return data
}


