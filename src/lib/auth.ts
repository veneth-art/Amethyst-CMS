"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim()
  const password = String(formData.get("password") ?? "")

  if (!email || !password) {
    return { error: "Email and password are required." }
  }

  const supabase = createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: "Invalid email or password." }
  }

  revalidatePath("/", "layout")
  redirect("/admin")
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/admin/login")
}

export async function getSession() {
  const supabase = createClient()
  const { data } = await supabase.auth.getUser()
  return data.user
}

export async function getProfile() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", user.id)
    .single()

  return profile
}

export async function requireAuth() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/admin/login")
  }
  return user
}

export async function requireRole(allowedRoles: string[]) {
  const profile = await getProfile()
  if (!profile) {
    redirect("/admin/login")
  }
  if (!allowedRoles.includes(profile.role)) {
    // Not authorized — send to admin root (which will show what they can see)
    redirect("/admin")
  }
  return profile
}
