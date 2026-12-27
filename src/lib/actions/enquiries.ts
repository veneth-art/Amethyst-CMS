"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const enquirySchema = z.object({
  type: z.enum(["table", "flower", "event"]),
  name: z.string().min(1, "Name is required"),
  contact: z.string().min(1, "Contact is required"),
  event_id: z.string().uuid().optional().nullable(),
  preferred_at: z.string().optional().nullable(),
  guests: z.coerce.number().min(1).max(20).optional().nullable(),
  message: z.string().max(1000).optional().nullable(),
  // Honeypot: must be empty. Any value => spam.
  _honeypot: z.string().optional().nullable(),
})

export type EnquiryActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> }

export async function submitEnquiry(
  _prev: unknown,
  formData: FormData
): Promise<EnquiryActionResult> {
  const supabase = createClient()

  // Honeypot check — filled means a bot submitted the form.
  const honeypot = formData.get("_honeypot")
  if (honeypot && String(honeypot).trim() !== "") {
    return { ok: false, message: "Submission rejected." }
  }

  const raw = {
    type: formData.get("type"),
    name: formData.get("name"),
    contact: formData.get("contact"),
    event_id: formData.get("event_id") || undefined,
    preferred_at: formData.get("preferred_at") || undefined,
    guests: formData.get("guests")
      ? Number(formData.get("guests"))
      : undefined,
    message: formData.get("message") || undefined,
  }

  const parsed = enquirySchema.safeParse(raw)
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {}
    for (const [key, issues] of Object.entries(
      parsed.error.flatten().fieldErrors
    )) {
      fieldErrors[key] = issues
    }
    return { ok: false, message: "Please fix the errors above.", fieldErrors }
  }

  const { type, event_id, guests } = parsed.data

  // Rule 5: block registration if the event is full or would exceed capacity.
  if (type === "event" && event_id) {
    const seatsLeft = await getEventSeatsLeft(event_id)
    const requested = guests ?? 1
    if (seatsLeft <= 0) {
      return { ok: false, message: "This event is fully booked." }
    }
    if (requested > seatsLeft) {
      return {
        ok: false,
        message: `Only ${seatsLeft} seat${seatsLeft === 1 ? "" : "s"} left.`,
      }
    }
  }

  const { error } = await supabase
    .from("enquiries")
    .insert({ ...parsed.data, status: "new" })

  if (error) {
    return { ok: false, message: "Could not save your request. Try again." }
  }

  revalidatePath("/admin/inbox")
  return {
    ok: true,
    message:
      type === "event"
        ? "Your registration request has been received."
        : type === "flower"
          ? "Your flower enquiry has been received."
          : "Your table request has been received.",
  }
}

async function getEventSeatsLeft(eventId: string): Promise<number> {
  const supabase = createClient()
  const { data, error } = await supabase.rpc("event_seats_left", {
    p_event_id: eventId,
  })
  if (error) return 0
  return Number(data ?? 0)
}
