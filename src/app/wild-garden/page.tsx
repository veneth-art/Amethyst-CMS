export const dynamic = "force-dynamic"

import Link from "next/link"
import { getMenuCategories, getMenuItems, getLocations } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import SoldOutBadge from "@/components/public/sold-out-badge"
import EmptyState from "@/components/public/empty-state"
import EnquiryForm from "@/components/public/enquiry-form"
import PreviewBanner from "@/components/public/preview-banner"

const DEMO_NOTICE =
  "Demo form. No booking or order is made. Please do not enter real personal details."

export async function getMenuWithFilters(searchParams: {
  category?: string | null
  veg?: string | null
  vegan?: string | null
  preview?: string | null
}) {
  const preview = searchParams.preview === "1"
  const [categories, items, locations] = await Promise.all([
    getMenuCategories(),
    getMenuItems({ availableOnly: true, preview }),
    getLocations(),
  ])

  let filtered = items
  if (searchParams.category) {
    filtered = filtered.filter((i) => i.category_id === searchParams.category)
  }
  if (searchParams.veg === "1") {
    filtered = filtered.filter((i) => i.is_veg)
  }
  if (searchParams.vegan === "1") {
    filtered = filtered.filter((i) => i.is_vegan)
  }

  return { categories, items: filtered, locations }
}

export default async function WildGarden({
  searchParams,
}: {
  searchParams: { category?: string; veg?: string; vegan?: string; preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const { categories, items, locations } = await getMenuWithFilters(searchParams)
  const cafe = locations.find((l) => l.name === "Wild Garden")

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Wild Garden &mdash; Café
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              Seasonal, plant-forward cooking served all day in the garden.
              {cafe && (
                <>
                  <br />
                  Open {cafe.opens_at} &ndash; {cafe.closes_at}, daily.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            <Link
              href="?veg={searchParams.veg}&vegan={searchParams.vegan}"
              className={`px-4 py-2 rounded-md text-sm font-body transition-colors border ${
                !searchParams.category
                  ? "bg-leaf text-white border-leaf"
                  : "border-sand text-ink/70 hover:bg-ink/5"
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`?category=${cat.id}&veg={searchParams.veg}&vegan={searchParams.vegan}`}
                className={`px-4 py-2 rounded-md text-sm font-body transition-colors border ${
                  searchParams.category === cat.id
                    ? "bg-leaf text-white border-leaf"
                    : "border-sand text-ink/70 hover:bg-ink/5"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Filters — GET form submits back to this page server-side */}
          <form action="" method="get" className="flex flex-wrap gap-4 items-center mb-12">
            <input
              type="hidden"
              name="category"
              defaultValue={searchParams.category ?? ""}
            />
            <label className="flex items-center gap-2 text-sm font-body text-ink/80 cursor-pointer">
              <input
                type="checkbox"
                name="veg"
                value="1"
                defaultChecked={searchParams.veg === "1"}
                onChange={(e) => (e.target as HTMLInputElement).form?.requestSubmit()}
                className="rounded border-sand text-leaf"
              />
              Veg
            </label>
            <label className="flex items-center gap-2 text-sm font-body text-ink/80 cursor-pointer">
              <input
                type="checkbox"
                name="vegan"
                value="1"
                defaultChecked={searchParams.vegan === "1"}
                onChange={(e) => (e.target as HTMLInputElement).form?.requestSubmit()}
                className="rounded border-sand text-amethyst"
              />
              Vegan
            </label>
          </form>

          {/* Menu list */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {items.length > 0 ? (
              items.map((item) => (
                <article
                  key={item.id}
                  className="border border-sand rounded p-6 group hover:bg-ink/1 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-heading text-lg font-semibold text-ink group-hover:text-amethyst transition-colors">
                        {item.name}
                      </h3>
                      {!item.is_available && <SoldOutBadge className="mt-0.5" />}
                    </div>
                    <span className="font-heading font-semibold text-ink">
                      ₹{item.price.toLocaleString()}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2 mb-4">
                    {item.is_veg && (
                      <li className="text-[10px] px-2 py-0.5 rounded border border-sand/50 text-ink/50 uppercase tracking-wider font-body">
                        Veg
                      </li>
                    )}
                    {item.is_vegan && (
                      <li className="text-[10px] px-2 py-0.5 rounded border border-amethyst/50 text-amethyst uppercase tracking-wider font-body">
                        Vegan
                      </li>
                    )}
                  </ul>
                  {item.description && (
                    <p className="text-sm text-ink/70 font-body leading-relaxed mb-4">
                      {item.description}
                    </p>
                  )}
                  <ImagePlaceholder
                    src={item.image_path ?? null}
                    alt={item.image_alt ?? item.name}
                    width={200}
                    height={150}
                    className="rounded border border-sand"
                  />
                </article>
              ))
            ) : (
              <EmptyState
                title="No dishes match your filters."
                hint="Try a different category or clear the filters."
              />
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-leaf/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-2">
            Request a table
          </h2>
          <p className="text-sm text-ink/60 font-body mb-8">
            {DEMO_NOTICE}
          </p>
          <EnquiryForm type="table" buttonLabel="Send request" />
        </div>
      </section>
    </div>
  )
}
