import Link from "next/link"
import { getEvents } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import PreviewBanner from "@/components/public/preview-banner"

export const dynamic = "force-dynamic"

export default async function Events({
  searchParams,
}: {
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const [upcoming, past] = await Promise.all([
    getEvents({ upcoming: true, preview }),
    getEvents({ upcoming: false, preview }),
  ])

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Events
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              Gatherings in the garden — workshops, dinners, talks and more.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-10">
            Upcoming
          </h2>
          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {upcoming.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState title="No upcoming events." hint="New events appear here once published." />
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="py-16 bg-leaf/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-semibold text-ink mb-10">
              Archive
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {past.map((event) => (
                <EventCard key={event.id} event={event} archived />
              ))}
            </div>
          </div>
        </section>
      )}

      {past.length === 0 && upcoming.length === 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <EmptyState
              title="No events yet."
              hint="Events appear here once published."
            />
          </div>
        </section>
      )}
    </div>
  )
}

function EventCard({
  event,
  archived,
}: {
  event: {
    id: string
    title: string
    slug: string
    starts_at: string
    ends_at: string
    seats: number
    poster_path: string | null
    poster_alt: string | null
    status: string
  }
  archived?: boolean
}) {
  const startsAt = new Date(event.starts_at).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })
  const startsTime = new Date(event.starts_at).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <article className="border border-sand rounded p-6 group hover:bg-ink/1 transition-colors">
      <div className="mb-4">
        <ImagePlaceholder
          src={event.poster_path ?? null}
          alt={event.poster_alt ?? event.title}
          width={320}
          height={200}
          className="h-48 w-full object-cover rounded border border-sand"
        />
      </div>
      {archived && (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-body font-medium uppercase tracking-wider bg-sand text-ink/70 mb-3">
          Archived
        </span>
      )}
      <h3 className="font-heading text-lg font-semibold text-ink group-hover:text-amethyst transition-colors mb-1">
        {event.title}
      </h3>
      <p className="text-sm text-ink/70 font-body mb-3">
        {startsAt} &middot; {startsTime}
      </p>
      <p className="text-xs font-body text-ink/50 mb-4">
        {event.seats} seats
      </p>
      <Link
        href={`/events/${event.slug}`}
        className="inline-flex items-center gap-1.5 text-amethyst font-body font-medium text-sm"
      >
        See details &rarr;
      </Link>
    </article>
  )
}
