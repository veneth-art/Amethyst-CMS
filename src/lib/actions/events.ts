"use server"

import { createEvent, deleteEvent, updateEvent } from "@/lib/data"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const eventSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  description_intro: z.string().optional().nullable(),
  description_details: z.string().optional().nullable(),
  starts_at: z.string().datetime({ offset: true }).optional(),
  ends_at: z.string().datetime({ offset: true }).optional(),
  seats: z.coerce.number().int().nonnegative(),
  status: z.enum(["draft", "published"]),
})

export type EventActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string }

export async function createEventAction(formData: FormData): Promise<EventActionResult> {
  const parsed = eventSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    description_intro: formData.get("description_intro") || undefined,
    description_details: formData.get("description_details") || undefined,
    starts_at: formData.get("starts_at") || undefined,
    ends_at: formData.get("ends_at") || undefined,
    seats: formData.get("seats"),
    status: formData.get("status"),
  })
  if (!parsed.success) {
    return { ok: false, message: "Please fix the form errors." }
  }

  const startsAt = parsed.data.starts_at
  const endsAt = parsed.data.ends_at
  if (startsAt && endsAt && new Date(endsAt) <= new Date(startsAt)) {
    return { ok: false, message: "Ends at must be after starts at." }
  }

  try {
    await createEvent({
      slug: parsed.data.slug,
      title: parsed.data.title,
      description: {
        intro: parsed.data.description_intro ?? null,
        details: parsed.data.description_details ?? null,
      },
      starts_at: startsAt ?? new Date().toISOString(),
      ends_at: endsAt ?? new Date().toISOString(),
      seats: parsed.data.seats,
      status: parsed.data.status,
    })
    revalidatePath("/events", "layout")
    return { ok: true, message: "Event created." }
  } catch {
    return { ok: false, message: "Could not create event." }
  }
}

export async function updateEventAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  const parsed = eventSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    description_intro: formData.get("description_intro") || undefined,
    description_details: formData.get("description_details") || undefined,
    starts_at: formData.get("starts_at") || undefined,
    ends_at: formData.get("ends_at") || undefined,
    seats: formData.get("seats"),
    status: formData.get("status"),
  })
  if (!parsed.success) return

  const startsAt = parsed.data.starts_at
  const endsAt = parsed.data.ends_at

  await updateEvent(id, {
    slug: parsed.data.slug,
    title: parsed.data.title,
    description: {
      intro: parsed.data.description_intro ?? null,
      details: parsed.data.description_details ?? null,
    },
    starts_at: startsAt ?? new Date().toISOString(),
    ends_at: endsAt ?? new Date().toISOString(),
    seats: parsed.data.seats,
    status: parsed.data.status,
  })
  revalidatePath("/events", "layout")
}

export async function deleteEventAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  await deleteEvent(id)
  revalidatePath("/events", "layout")
}
