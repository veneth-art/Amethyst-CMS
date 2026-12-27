"use client"

import { useActionState } from "react"
import { signIn } from "@/lib/auth"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    (_state: { error: string } | null, formData: FormData) =>
      signIn(formData),
    null
  )

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <div className="max-w-md w-full border border-sand bg-white p-10 sm:p-12 shadow-none">
        <div className="text-center mb-10">
          <div className="flex items-center gap-2 justify-center mb-4">
            <span className="text-[22px] font-heading font-bold text-ink tracking-tighter">
              Amethyst
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amethyst font-body font-bold">
              admin
            </span>
          </div>
          <h1 className="font-heading text-2xl font-semibold text-ink tracking-tight">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-ink/60 font-body">
            Staff access to the editorial CMS.
          </p>
        </div>

        <form action={formAction} className="space-y-5" method="POST">
          <div className="space-y-2">
            <label className="block text-xs font-body font-medium text-ink/80 uppercase tracking-wider">
              Email
            </label>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded border border-sand bg-ivory px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-body font-medium text-ink/80 uppercase tracking-wider">
              Password
            </label>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded border border-sand bg-ivory px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none transition-colors disabled:opacity-50"
              disabled={isPending}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-leaf px-4 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {state && state.error && (
          <p className="mt-4 text-xs font-body text-terracotta bg-terracotta/10 rounded px-3 py-2">
            {state.error}
          </p>
        )}

        <p className="mt-10 text-[10px] font-body text-ink/40 uppercase tracking-widest text-center">
          Unofficial design concept. Sample content only.
        </p>
      </div>
    </div>
  )
}
