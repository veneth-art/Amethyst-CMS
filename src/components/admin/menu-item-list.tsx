"use client"

import { useActionState } from "react"
import {
  toggleAvailability,
  publishMenuItem,
  updateMenuItem,
  type MenuActionResult,
} from "@/lib/actions/menu"

export interface MenuItemRowProps {
  item: {
    id: string
    name: string
    image_path: string | null
    image_alt: string | null
    category_name: string | null
    price: number
    is_veg: boolean
    is_vegan: boolean
    is_available: boolean
    status: "draft" | "published"
    sort_order: number
  }
}

export default function MenuItemRow({ item }: MenuItemRowProps) {
  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 group hover:bg-ink/1 transition-colors border-b border-sand/30 last:border-0">
      <div className="flex items-center gap-3 sm:flex-shrink-0">
        <div className="flex-shrink-0 w-16 h-16 rounded border border-sand overflow-hidden bg-ivory">
          {item.image_path ? (
            <img
              src={item.image_path}
              alt={item.image_alt ?? item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
              No image
            </div>
          )}
        </div>
        <div>
          <p className="font-body font-medium text-ink">{item.name}</p>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            {item.category_name}
          </p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-4 gap-4 sm:flex-row sm:items-center">
        <UpdateForm item={item} />
      </div>

      <div className="flex items-center gap-3 sm:flex-shrink-0">
        <form action={toggleAvailability} className="inline" method="POST">
          <input type="hidden" name="id" value={item.id} />
          <input
            type="hidden"
            name="is_available"
            value={String(item.is_available)}
          />
          <button
            type="submit"
            className={`px-3 py-1.5 rounded text-[10px] font-body font-bold uppercase tracking-wider transition-colors ${
              !item.is_available
                ? "bg-terracotta text-white"
                : "border border-sand text-ink/60 hover:bg-terracotta/10"
            }`}
          >
            {!item.is_available ? "Sold out" : "Available"}
          </button>
        </form>
        <form action={publishMenuItem} className="inline" method="POST">
          <input type="hidden" name="id" value={item.id} />
          <input type="hidden" name="status" value={item.status} />
          <button
            type="submit"
            className={`px-3 py-1.5 rounded text-[10px] font-body font-bold uppercase tracking-wider transition-colors ${
              item.status === "published"
                ? "bg-leaf text-white"
                : "border border-sand text-ink/60"
            }`}
          >
            {item.status === "published" ? "Published" : "Draft"}
          </button>
        </form>
      </div>
    </div>
  )
}

function UpdateForm({ item }: { item: MenuItemRowProps["item"] }) {
  const [state, formAction] = useActionState(
    (_s: MenuActionResult | null, fd: FormData) => updateMenuItem(fd),
    null
  )

  return (
    <form action={formAction} className="space-y-2" method="POST">
      <input type="hidden" name="id" value={item.id} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          name="name"
          defaultValue={item.name}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
        <input
          name="price"
          type="number"
          step="0.01"
          defaultValue={item.price}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-2 text-[10px] font-body">
        <input
          name="is_veg"
          type="checkbox"
          defaultChecked={item.is_veg}
          className="rounded border-sand text-leaf"
        />
        <label className="text-ink/60">Veg</label>
        <input
          name="is_vegan"
          type="checkbox"
          defaultChecked={item.is_vegan}
          className="ml-2 rounded border-sand text-amethyst"
        />
        <label className="text-ink/60">Vegan</label>
        <input
          name="sort_order"
          type="number"
          defaultValue={item.sort_order}
          className="w-12 rounded border border-sand bg-white px-2 py-1.5 text-[11px] font-body text-ink text-center focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Save
        </button>
        {state && !state.ok && (
          <span className="text-[10px] text-terracotta font-medium">
            {state.message}
          </span>
        )}
      </div>
    </form>
  )
}
