"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const menuUpdateSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().nullable(),
  price: z.coerce.number().nonnegative(),
  is_veg: z.boolean(),
  is_vegan: z.boolean(),
  is_available: z.boolean(),
  status: z.enum(["draft", "published"]),
  sort_order: z.coerce.number().int(),
})

export type MenuActionResult =
  | { ok: true }
  | { ok: false; message: string }

export async function updateMenuItem(formData: FormData): Promise<MenuActionResult> {
  const supabase = createClient()

  const raw = {
    id: formData.get("id"),
    name: formData.get("name"),
    description: formData.get("description"),
    price: formData.get("price"),
    is_veg: formData.get("is_veg") === "on",
    is_vegan: formData.get("is_vegan") === "on",
    is_available: formData.get("is_available") === "on",
    status: formData.get("status"),
    sort_order: formData.get("sort_order"),
  }

  const parsed = menuUpdateSchema.safeParse(raw)
  if (!parsed.success) {
    return { ok: false, message: "Invalid menu item data." }
  }

  const { error } = await supabase
    .from("menu_items")
    .update({
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      is_veg: parsed.data.is_veg,
      is_vegan: parsed.data.is_vegan,
      is_available: parsed.data.is_available,
      status: parsed.data.status,
      sort_order: parsed.data.sort_order,
    })
    .eq("id", parsed.data.id)

  if (error) {
    return { ok: false, message: "Could not update menu item." }
  }

  revalidatePath("/admin/menu", "layout")
  revalidatePath("/wild-garden", "layout")
  revalidatePath("/", "layout")
  return { ok: true }
}

export async function toggleAvailability(formData: FormData): Promise<void> {
  const supabase = createClient()
  const id = formData.get("id")
  const isAvailable = formData.get("is_available") === "true"

  await supabase
    .from("menu_items")
    .update({ is_available: !isAvailable })
    .eq("id", id)

  revalidatePath("/admin/menu", "layout")
  revalidatePath("/wild-garden", "layout")
  revalidatePath("/", "layout")
}

export async function publishMenuItem(formData: FormData): Promise<void> {
  const supabase = createClient()
  const id = formData.get("id")
  const status = formData.get("status")
  const next = status === "published" ? "draft" : "published"

  await supabase
    .from("menu_items")
    .update({ status: next })
    .eq("id", id)

  revalidatePath("/admin/menu", "layout")
  revalidatePath("/wild-garden", "layout")
  revalidatePath("/", "layout")
}

const reorderSchema = z.array(
  z.object({ id: z.string().uuid(), sort_order: z.coerce.number().int() })
)

export async function reorderMenuItems(formData: FormData): Promise<MenuActionResult> {
  const supabase = createClient()
  const raw = formData.get("items")

  let parsed: { id: string; sort_order: number }[]
  try {
    parsed = JSON.parse(String(raw ?? "[]"))
  } catch {
    return { ok: false, message: "Invalid ordering data." }
  }

  const validated = reorderSchema.safeParse(parsed)
  if (!validated.success) {
    return { ok: false, message: "Invalid ordering data." }
  }

  for (const item of validated.data) {
    const { error } = await supabase
      .from("menu_items")
      .update({ sort_order: item.sort_order })
      .eq("id", item.id)
    if (error) {
      return { ok: false, message: "Could not reorder items." }
    }
  }

  revalidatePath("/admin/menu", "layout")
  revalidatePath("/wild-garden", "layout")
  return { ok: true }
}
