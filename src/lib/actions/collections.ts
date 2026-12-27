"use server"

import { createCollection, deleteCollection, updateCollection } from "@/lib/data"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const collectionSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  designer: z.string().optional().nullable(),
  season: z.string().optional().nullable(),
  status: z.enum(["draft", "published"]),
})

export type CollectionActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string }

export async function createCollectionAction(formData: FormData): Promise<CollectionActionResult> {
  const raw = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    designer: formData.get("designer") || undefined,
    season: formData.get("season") || undefined,
    images: JSON.parse(String(formData.get("images") ?? "[]")),
    status: formData.get("status"),
  }

  const parsed = collectionSchema.safeParse(raw)
  if (!parsed.success) {
    return { ok: false, message: "Please fix the form errors." }
  }

  try {
    await createCollection({
      slug: parsed.data.slug,
      title: parsed.data.title,
      designer: parsed.data.designer ?? null,
      season: parsed.data.season ?? null,
      images: raw.images as string[],
      status: parsed.data.status,
    })
    revalidatePath("/upstairs", "layout")
    return { ok: true, message: "Collection created." }
  } catch {
    return { ok: false, message: "Could not create collection." }
  }
}

export async function updateCollectionStatus(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  const status = formData.get("status") as "draft" | "published"

  await updateCollection(id, { status })
  revalidatePath("/upstairs", "layout")
}

export async function deleteCollectionAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string

  await deleteCollection(id)
  revalidatePath("/upstairs", "layout")
}

const collectionUpdateSchema = z.object({
  designer: z.string().optional().nullable(),
  season: z.string().optional().nullable(),
  story_intro: z.string().optional(),
  story_details: z.string().optional(),
  status: z.enum(["draft", "published"]),
})

export async function updateCollectionAction(formData: FormData): Promise<{ ok: boolean; message: string }> {
  const id = formData.get("id") as string
  const raw = {
    designer: String(formData.get("designer") ?? ""),
    season: String(formData.get("season") ?? ""),
    status: String(formData.get("status") ?? "draft"),
    story_intro: String(formData.get("story_intro") ?? ""),
    story_details: String(formData.get("story_details") ?? ""),
  }

  const parsed = collectionUpdateSchema.safeParse({
    intro: raw.story_intro,
    details: raw.story_details,
  })
  if (!parsed.success) {
    return { ok: false, message: "Invalid story data." }
  }

  try {
    await updateCollection(id, {
      designer: raw.designer || null,
      season: raw.season || null,
      story: parsed.data,
      status: raw.status as "draft" | "published",
    })
    revalidatePath("/upstairs", "layout")
    return { ok: true, message: "Collection updated." }
  } catch {
    return { ok: false, message: "Could not update collection." }
  }
}

