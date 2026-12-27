"use server"

import { createAdminClient } from "@/lib/supabase/admin"
import { getSession } from "@/lib/auth"
import { revalidatePath } from "next/cache"

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export type UploadImageResult =
  | { ok: true; url: string; path: string }
  | { ok: false; message: string };

export async function uploadImage(
  file: File
): Promise<UploadImageResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, message: "You must be signed in to upload images." }
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      ok: false,
      message: "Only JPG, PNG, WEBP and GIF images are allowed.",
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { ok: false, message: "Image must be under 5 MB." };
  }

  // Unique path: images/{userId}/{timestamp}-{random}.{ext}
  const ext = file.name.split(".").pop() ?? "jpg";
  const fileName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const path = `images/${session.id}/${fileName}`;

  const supabase = createAdminClient();
  const { error } = await supabase.storage.from("images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    return { ok: false, message: "Upload failed. Try again." };
  }

  const { data } = supabase.storage.from("images").getPublicUrl(path);

  revalidatePath("/admin/collections", "layout");
  revalidatePath("/admin/bouquets", "layout");
  revalidatePath("/admin/events", "layout");
  revalidatePath("/admin/journal", "layout");

  return { ok: true, url: data.publicUrl, path };
}
