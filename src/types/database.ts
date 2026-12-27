/**
 * Database types for the Amethyst CMS schema.
 * Hand-maintained to mirror supabase/schema.sql.
 * Keep these in sync with the database.
 */

export type UserRole = "owner" | "cafe_manager" | "events_editor";
export type PublishStatus = "draft" | "published";
export type EnquiryType = "table" | "flower" | "event";
export type EnquiryStatus = "new" | "confirmed" | "closed";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
}

export interface MenuCategory {
  id: string;
  name: string;
  sort_order: number;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  image_path: string | null;
  image_alt: string | null;
  is_veg: boolean;
  is_vegan: boolean;
  is_available: boolean;
  status: PublishStatus;
  sort_order: number;
  updated_at: string;
}

export interface DailySpecial {
  id: string;
  menu_item_id: string;
  special_date: string;
  note: string | null;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  designer: string | null;
  season: string | null;
  story: Json | null;
  images: Json;
  status: PublishStatus;
}

export interface Bouquet {
  id: string;
  name: string;
  occasion: string | null;
  starting_price: number | null;
  image_path: string | null;
  image_alt: string | null;
  status: PublishStatus;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  description: Json | null;
  starts_at: string;
  ends_at: string;
  seats: number;
  poster_path: string | null;
  poster_alt: string | null;
  status: PublishStatus;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  cover_path: string | null;
  cover_alt: string | null;
  body: Json | null;
  author: string | null;
  published_at: string | null;
  status: PublishStatus;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  opens_at: string;
  closes_at: string;
  phone: string | null;
  sort_order: number;
}

export interface Enquiry {
  id: string;
  type: EnquiryType;
  name: string;
  contact: string;
  event_id: string | null;
  preferred_at: string | null;
  guests: number | null;
  message: string | null;
  status: EnquiryStatus;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "id">;
        Update: Partial<Profile>;
      };
      menu_categories: {
        Row: MenuCategory;
        Insert: Omit<MenuCategory, "id">;
        Update: Partial<MenuCategory>;
      };
      menu_items: {
        Row: MenuItem;
        Insert: Omit<MenuItem, "id" | "updated_at">;
        Update: Partial<MenuItem>;
      };
      daily_specials: {
        Row: DailySpecial;
        Insert: Omit<DailySpecial, "id">;
        Update: Partial<DailySpecial>;
      };
      collections: {
        Row: Collection;
        Insert: Omit<Collection, "id">;
        Update: Partial<Collection>;
      };
      bouquets: {
        Row: Bouquet;
        Insert: Omit<Bouquet, "id">;
        Update: Partial<Bouquet>;
      };
      events: {
        Row: Event;
        Insert: Omit<Event, "id">;
        Update: Partial<Event>;
      };
      journal_posts: {
        Row: JournalPost;
        Insert: Omit<JournalPost, "id">;
        Update: Partial<JournalPost>;
      };
      locations: {
        Row: Location;
        Insert: Omit<Location, "id">;
        Update: Partial<Location>;
      };
      enquiries: {
        Row: Enquiry;
        Insert: Omit<Enquiry, "id" | "created_at">;
        Update: Partial<Enquiry>;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      event_seats_left: {
        Args: { p_event_id: string };
        Returns: number;
      };
    };
    Enums: {
      user_role: UserRole;
      publish_status: PublishStatus;
      enquiry_type: EnquiryType;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Generic JSON type for jsonb columns.
export type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };
