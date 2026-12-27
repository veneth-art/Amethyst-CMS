import { getAdminMenuItems } from "@/lib/data"
import MenuItemRow from "@/components/admin/menu-item-list"
import Link from "next/link"

export default async function AdminMenu() {
  const items = await getAdminMenuItems()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Menu
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Dishes, prices, availability and publish state.
          </p>
        </div>
        <Link
          href="/wild-garden"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View café &rarr;
        </Link>
      </div>

      <div className="border border-sand rounded">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <input
            id="menu-search"
            type="search"
            placeholder="Search dishes…"
            className="w-full rounded border border-sand bg-white px-4 py-2.5 text-ink font-body focus:border-amethyst focus:outline-none transition-colors"
          />
        </div>

        <div className="divide-y divide-sand">
          {items.length > 0 ? (
            items.map((item) => (
              <MenuItemRow
                key={item.id}
                item={{
                  id: item.id,
                  name: item.name,
                  image_path: item.image_path,
                  image_alt: item.image_alt,
                  category_name: item.category_name,
                  price: item.price,
                  is_veg: item.is_veg,
                  is_vegan: item.is_vegan,
                  is_available: item.is_available,
                  status: item.status,
                  sort_order: item.sort_order,
                }}
              />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">No menu items yet.</p>
            </div>
          )}
        </div>
      </div>

      <p className="text-[10px] font-body text-ink/40 uppercase tracking-widest">
        One-tap sold-out switch + price changes revalidate the live site.
      </p>
    </div>
  )
}
