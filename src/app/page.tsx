export const dynamic = "force-dynamic"

import Link from "next/link"
import { getTodaysSpecial, getLocations, getNextEvent, getJournalPosts } from "@/lib/data"
import SoldOutBadge from "@/components/public/sold-out-badge"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import PreviewBanner from "@/components/public/preview-banner"

export default async function Home({
  searchParams,
}: {
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const [special, locations, nextEvent, latestJournal] = await Promise.all([
    getTodaysSpecial({ preview }),
    getLocations(),
    getNextEvent({ preview }),
    getJournalPosts({ preview }),
  ])

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              One garden, many stories
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              A café, a boutique and a flower shop — run by one small team,
              updated through a single editorial CMS.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4">
              <Link
                href="/visit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-leaf text-white text-sm font-medium hover:bg-amethyst transition-colors"
              >
                Plan a visit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {special && (
        <section className="border-y border-sand bg-ivory py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 text-ink/50 text-sm uppercase tracking-widest font-body font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-amethyst" />
              Today&rsquo;s special
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <ImagePlaceholder
                  src={special.menu_items?.image_path ?? null}
                  alt={special.menu_items?.image_alt ?? special.menu_items?.name ?? "Today's special"}
                  width={400}
                  height={300}
                  className="rounded overflow-hidden border border-sand"
                />
                {!special.menu_items?.image_path && (
                  <p className="mt-3 text-xs text-ink/40 font-body">
                    No image set for this dish.
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-body text-amethyst font-medium uppercase tracking-wider">
                    {special.menu_items?.menu_categories?.name}
                  </span>
                  {!special.menu_items.is_available && <SoldOutBadge />}
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                  {special.menu_items.name}
                </h2>
                <p className="text-base text-ink/80 font-body leading-relaxed">
                  {special.menu_items.description}
                </p>
                <p className="text-lg font-heading font-semibold text-ink">
                  ₹{special.menu_items.price.toLocaleString()}
                </p>
                {special.note && (
                  <p className="text-sm text-ink/60 font-body italic">
                    {special.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-12">
            Three spaces
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.map((location) => (
              <Link
                key={location.id}
                href="/visit"
                className="block group"
              >
                <div className="border border-sand rounded p-6 hover:bg-amethyst/5 transition-colors">
                  <h3 className="font-heading text-xl font-semibold text-ink group-hover:text-amethyst transition-colors">
                    {location.name}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70 font-body leading-relaxed">
                    {location.address}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-2 text-xs font-body text-ink/60">
                    <div className="col-span-2">
                      <dt>Hours</dt>
                      <dd className="mt-1">
                        {location.opens_at} &ndash; {location.closes_at}, daily
                      </dd>
                    </div>
                    {location.phone && (
                      <>
                        <dt>Phone</dt>
                        <dd className="mt-1">{location.phone}</dd>
                      </>
                    )}
                  </dl>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-leaf/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink mb-6">
              Next event
            </h2>
            {nextEvent ? (
              <>
                <h3 className="font-heading text-xl font-semibold text-ink mb-2">
                  {nextEvent.title}
                </h3>
                <p className="text-sm text-ink/70 font-body mb-4">
                  {new Date(nextEvent.starts_at).toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <Link
                  href={`/events/${nextEvent.slug}`}
                  className="inline-flex items-center gap-1.5 text-amethyst font-body font-medium"
                >
                  See details &rarr;
                </Link>
              </>
            ) : (
              <EmptyState title="No events planned yet." hint="Check back soon." />
            )}
          </div>
          <div className="hidden md:block">
            <ImagePlaceholder
              src={nextEvent?.poster_path ?? null}
              alt={nextEvent?.poster_alt ?? "Next event"}
              width={400}
              height={300}
              className="rounded border border-sand"
            />
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-3xl font-semibold text-ink">
              From the journal
            </h2>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-amethyst font-body font-medium text-sm"
            >
              All stories &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestJournal.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/journal/${post.slug}`} className="block">
                <div className="border border-sand rounded overflow-hidden group">
                  {post.cover_path ? (
                    <ImagePlaceholder
                      src={post.cover_path}
                      alt={post.cover_alt ?? post.title}
                      width={320}
                      height={240}
                      className="h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <ImagePlaceholder
                      src={null}
                      alt={post.cover_alt ?? post.title}
                      width={320}
                      height={240}
                      className="h-48 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <p className="text-xs font-body text-amethyst uppercase tracking-wider font-medium">
                      Journal
                    </p>
                    <h3 className="font-heading text-lg font-semibold text-ink mt-2 leading-snug">
                      {post.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {latestJournal.length === 0 && (
            <EmptyState title="No journal posts yet." hint="Stories appear here once published." />
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border border-sand rounded bg-leaf p-8 sm:p-12 text-center sm:text-left">
          <h2 className="font-heading text-2xl font-semibold text-ink mb-4">
            Plan your visit
          </h2>
          <p className="text-base text-ink/80 font-body mb-6">
            {locations.length > 0 ? (
              <>
                {locations.map((l) => (
                  <span key={l.id} className="block sm:inline sm:mr-4 text-sm font-body">
                    {l.name}: {l.opens_at} &ndash; {l.closes_at}
                  </span>
                ))}
              </>
            ) : (
              "Visit us at our garden in Chennai."
            )}
          </p>
          <Link
            href="/visit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-md border border-amethyst text-amethyst text-sm font-medium hover:bg-amethyst hover:text-white transition-colors"
          >
            See address &amp; hours
          </Link>
        </div>
      </section>
    </div>
  )
}
