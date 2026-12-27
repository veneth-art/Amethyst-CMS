"use server"

import { createBouquet, deleteBouquet, updateBouquet } from "@/lib/data"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const bouquetSchema = z.object({
  name: z.string().min(1, "Name is required"),
  occasion: z.string().optional().nullable(),
  starting_price: z.coerce.number().nonnegative().optional().nullable(),
  status: z.enum(["draft", "published"]),
})

export type BouquetActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string }

export async function createBouquetAction(formData: FormData): Promise<BouquetActionResult> {
  const parsed = bouquetSchema.safeParse({
    name: formData.get("name"),
    occasion: formData.get("occasion") || undefined,
    starting_price: formData.get("starting_price"),
    status: formData.get("status"),
  })
  if (!parsed.success) {
    return { ok: false, message: "Please fix the form errors." }
  }

  try {
    await createBouquet({
      name: parsed.data.name,
      occasion: parsed.data.occasion ?? null,
      starting_price: parsed.data.starting_price ?? null,
      status: parsed.data.status,
    })
    revalidatePath("/bloom", "layout")
    return { ok: true, message: "Bouquet created." }
  } catch {
    return { ok: false, message: "Could not create bouquet." }
  }
}

export async function updateBouquetAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  const parsed = bouquetSchema.safeParse({
    name: formData.get("name"),
    occasion: formData.get("occasion") || undefined,
    starting_price: formData.get("starting_price"),
    status: formData.get("status"),
  })
  if (!parsed.success) return

  await updateBouquet(id, {
    name: parsed.data.name,
    occasion: parsed.data.occasion ?? null,
    starting_price: parsed.data.starting_price ?? null,
    status: parsed.data.status,
  })
  revalidatePath("/bloom", "layout")
}

export async function deleteBouquetAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  await deleteBouquet(id)
  revalidatePath("/bloom", "layout")
}
