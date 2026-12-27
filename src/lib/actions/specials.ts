"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const specialSchema = z.object({
  menu_item_id: z.string().uuid(),
  special_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date"),
  note: z.string().nullable(),
})

export type SpecialActionResult =
  | { ok: true }
  | { ok: false; message: string }

export async function setSpecial(formData: FormData): Promise<SpecialActionResult> {
  const supabase = createClient()

  const parsed = specialSchema.safeParse({
    menu_item_id: formData.get("menu_item_id"),
    special_date: formData.get("special_date"),
    note: formData.get("note") || null,
  })

  if (!parsed.success) {
    return { ok: false, message: "Please pick a dish and a date." }
  }

  const { error } = await supabase
    .from("daily_specials")
    .upsert(
      {
        menu_item_id: parsed.data.menu_item_id,
        special_date: parsed.data.special_date,
        note: parsed.data.note,
      },
      { onConflict: "menu_item_id, special_date" }
    )

  if (error) {
    return { ok: false, message: "Could not set the special." }
  }

  revalidatePath("/admin/specials", "layout")
  revalidatePath("/", "layout")
  revalidatePath("/wild-garden", "layout")
  return { ok: true }
}

export async function removeSpecial(id: string): Promise<SpecialActionResult> {
  const supabase = createClient()

  const { error } = await supabase.from("daily_specials").delete().eq("id", id)

  if (error) {
    return { ok: false, message: "Could not remove the special." }
  }

  revalidatePath("/admin/specials", "layout")
  revalidatePath("/", "layout")
  revalidatePath("/wild-garden", "layout")
  return { ok: true }
}
