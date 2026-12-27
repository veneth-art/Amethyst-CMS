"use server"

import { updateEnquiryStatus } from "@/lib/data"

export async function updateEnquiryStatusAction(formData: FormData): Promise<void> {
  const id = formData.get("id") as string
  const status = formData.get("status") as "new" | "confirmed" | "closed"
  await updateEnquiryStatus(id, status)
}
