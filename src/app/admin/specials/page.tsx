import { getAdminDailySpecials, getMenuItemsForSpecial } from "@/lib/data"
import { removeSpecial } from "@/lib/actions/specials"
import SpecialForm from "@/components/admin/special-form"
import Link from "next/link"

export default async function AdminSpecials() {
  const [specials, menuItems] = await Promise.all([
    getAdminDailySpecials(),
    getMenuItemsForSpecial(),
  ])

  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Today&rsquo;s special
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Pick a published, available dish and the date it is featured.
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

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Set a new special
        </h2>
        <SpecialForm menuItems={menuItems} today={today} />
      </section>

      <section className="border border-sand rounded">
        <div className="border-b border-sand bg-leaf/30 p-5">
          <h2 className="font-heading text-xl font-semibold text-ink mb-3">
            Scheduled specials
          </h2>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            A dish can be the special on multiple dates.
          </p>
        </div>
        <div className="divide-y divide-sand">
          {specials.length > 0 ? (
            specials.map((s) => (
              <div key={s.id} className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <p className="font-body font-medium text-ink">
                    {s.menu_item_name}
                  </p>
                  <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
                    {s.category_name} &middot;
                    {new Date(s.special_date).toLocaleDateString("en-IN", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {s.note && (
                    <p className="text-[10px] font-body text-ink/40 italic">
                      &quot;{s.note}&quot;
                    </p>
                  )}
                  <button
                    onClick={() => removeSpecial(s.id)}
                    className="text-[10px] font-body font-medium text-terracotta hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-10 text-center">
              <p className="text-ink/50 font-body">
                No specials scheduled yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
