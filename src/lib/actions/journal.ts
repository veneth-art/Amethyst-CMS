"use server"

import {
  createJournalPost,
  deleteJournalPost,
  updateJournalPost,
} from "@/lib/data"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const journalSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  author: z.string().optional().nullable(),
  body: z.string().optional().nullable(), // JSON string of Tiptap doc
  cover_alt: z.string().optional().nullable(),
  status: z.enum(["draft", "published"]),
})

export type JournalActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string }

export async function createJournalAction(formData: FormData): Promise<JournalActionResult> {
  let body: any = null
  const bodyRaw = formData.get("body")
  if (bodyRaw && String(bodyRaw).trim()) {
    try {
      body = JSON.parse(String(bodyRaw))
    } catch {
      body = { type: "doc", content: [] }
    }
  }

  const parsed = journalSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    author: formData.get("author") || undefined,
    body,
    cover_alt: formData.get("cover_alt") || undefined,
    status: formData.get("status"),
  })
  if (!parsed.success) {
    return { ok: false, message: "Please fix the form errors." }
  }

  try {
    await createJournalPost({
      slug: parsed.data.slug,
      title: parsed.data.title,
      author: parsed.data.author ?? null,
      body: parsed.data.body ?? null,
      cover_alt: parsed.data.cover_alt ?? null,
      status: parsed.data.status,
    })
    revalidatePath("/journal", "layout")
    return { ok: true, message: "Journal post created." }
  } catch {
    return { ok: false, message: "Could not create journal post." }
  }
}

export async function updateJournalAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  let body: any = null
  const bodyRaw = formData.get("body")
  if (bodyRaw && String(bodyRaw).trim()) {
    try {
      body = JSON.parse(String(bodyRaw))
    } catch {
      body = { type: "doc", content: [] }
    }
  }

  const parsed = journalSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    author: formData.get("author") || undefined,
    body,
    cover_alt: formData.get("cover_alt") || undefined,
    status: formData.get("status"),
  })
  if (!parsed.success) return

  await updateJournalPost(id, {
    slug: parsed.data.slug,
    title: parsed.data.title,
    author: parsed.data.author ?? null,
    body: parsed.data.body ?? null,
    cover_alt: parsed.data.cover_alt ?? null,
    status: parsed.data.status,
  })
  revalidatePath("/journal", "layout")
}

export async function deleteJournalAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  await deleteJournalPost(id)
  revalidatePath("/journal", "layout")
}
