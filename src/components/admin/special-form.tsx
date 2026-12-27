"use client"

import { useActionState } from "react"
import {
  setSpecial,
  type SpecialActionResult,
} from "@/lib/actions/specials"

export interface SpecialFormProps {
  menuItems: Array<{
    id: string
    name: string
    category_name: string | null
  }>
  today: string
}

export default function SpecialForm({
  menuItems,
  today,
}: SpecialFormProps) {
  const [state, formAction] = useActionState(
    (_s: SpecialActionResult | null, fd: FormData) => setSpecial(fd),
    null
  )

  return (
    <form action={formAction} className="grid grid-cols-1 sm:grid-cols-4 gap-4" method="POST">
      <div className="col-span-1 sm:col-span-2 space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
          Dish
        </label>
        <select
          name="menu_item_id"
          required
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none transition-colors"
        >
          <option value="">Select a dish</option>
          {menuItems.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} &mdash; {m.category_name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-span-1 sm:col-span-1 space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
          Date
        </label>
        <input
          name="special_date"
          type="date"
          defaultValue={today}
          required
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none transition-colors"
        />
      </div>
      <div className="col-span-1 sm:col-span-1 space-y-2 flex items-end">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
          Note
        </label>
        <input
          name="note"
          placeholder="Chef&rsquo;s pick"
          className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none transition-colors"
        />
      </div>
      <div className="col-span-1 sm:col-span-1 flex items-end">
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-md bg-leaf px-4 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
        >
          Set special
        </button>
      </div>
      {state && !state.ok && (
        <p className="col-span-full text-[10px] text-terracotta font-medium mt-2">
          {state.message}
        </p>
      )}
    </form>
  )
}
