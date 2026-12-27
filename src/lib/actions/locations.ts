"use server"

import {
  createLocation,
  deleteLocation,
  updateLocation,
} from "@/lib/data"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const locationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  address: z.string().min(1, "Address is required"),
  opens_at: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
  closes_at: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
  phone: z.string().optional().nullable(),
  sort_order: z.coerce.number().int().nonnegative().default(0),
})

export type LocationActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string }

export async function createLocationAction(formData: FormData): Promise<LocationActionResult> {
  const parsed = locationSchema.safeParse({
    name: formData.get("name"),
    address: formData.get("address"),
    opens_at: formData.get("opens_at"),
    closes_at: formData.get("closes_at"),
    phone: formData.get("phone") || undefined,
    sort_order: formData.get("sort_order"),
  })
  if (!parsed.success) {
    return { ok: false, message: "Please fix the form errors." }
  }

  try {
    await createLocation({
      name: parsed.data.name,
      address: parsed.data.address,
      opens_at: parsed.data.opens_at,
      closes_at: parsed.data.closes_at,
      phone: parsed.data.phone ?? null,
      sort_order: parsed.data.sort_order,
    })
    revalidatePath("/visit", "layout")
    return { ok: true, message: "Location created." }
  } catch {
    return { ok: false, message: "Could not create location." }
  }
}

export async function updateLocationAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  const parsed = locationSchema.safeParse({
    name: formData.get("name"),
    address: formData.get("address"),
    opens_at: formData.get("opens_at"),
    closes_at: formData.get("closes_at"),
    phone: formData.get("phone") || undefined,
    sort_order: formData.get("sort_order"),
  })
  if (!parsed.success) return

  await updateLocation(id, {
    name: parsed.data.name,
    address: parsed.data.address,
    opens_at: parsed.data.opens_at,
    closes_at: parsed.data.closes_at,
    phone: parsed.data.phone ?? null,
    sort_order: parsed.data.sort_order,
  })
  revalidatePath("/visit", "layout")
}

export async function deleteLocationAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  await deleteLocation(id)
  revalidatePath("/visit", "layout")
}
