export const dynamic = "force-dynamic"

import Link from "next/link"
import {
  getEventBySlug,
  getEventSeatsLeft,
} from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EnquiryForm from "@/components/public/enquiry-form"
import PreviewBanner from "@/components/public/preview-banner"

export default async function EventPage({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const event = await getEventBySlug(params.slug, { preview })

  if (!event) {
    return (
      <div className="flex flex-col flex-1">
        <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-heading text-4xl font-semibold text-ink">
              Event not found
            </h1>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/events" className="text-amethyst font-body font-medium">
              &larr; Back to events
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const seatsLeft = await getEventSeatsLeft(event.id)
  const now = new Date()
  const isPast = new Date(event.ends_at) < now
  const isFull = seatsLeft <= 0

  const startsAt = new Date(event.starts_at).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  })
  const endsAt = new Date(event.ends_at).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  })

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              {event.title}
            </h1>
            <p className="mt-4 text-lg text-ink/80 font-body">
              {new Date(event.starts_at).toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="aspect-[4/3] rounded border border-sand overflow-hidden bg-ivory">
                {event.poster_path ? (
                  <ImagePlaceholder
                    src={event.poster_path}
                    alt={event.poster_alt ?? event.title}
                    width={640}
                    height={480}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImagePlaceholder
                    src={null}
                    alt={event.poster_alt ?? event.title}
                    width={640}
                    height={480}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="flex items-center gap-4 text-ink/60 text-sm font-body">
                <span className="font-heading font-semibold text-ink">{startsAt}</span>
                <span>&ndash;</span>
                <span className="font-heading font-semibold text-ink">{endsAt}</span>
              </div>

              <div className="flex items-center gap-4 text-ink/60 text-sm font-body">
                <span className="font-heading font-semibold text-ink">{event.seats}</span>
                <span>total seats</span>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-semibold text-ink">
                Details
              </h2>
              {event.description &&
              typeof event.description === "object" &&
              event.description !== null ? (
                <div className="prose prose-ink max-w-none text-ink/80 font-body leading-relaxed">
                  {String((event.description as Record<string, unknown>).intro || "") && (
                    <p>{String((event.description as Record<string, unknown>).intro)}</p>
                  )}
                  {String((event.description as Record<string, unknown>).details || "") && (
                    <p>{String((event.description as Record<string, unknown>).details)}</p>
                  )}
                </div>
              ) : (
                <p className="text-ink/60 font-body">
                  No description added for this event yet.
                </p>
              )}

              {isPast ? (
                <div className="rounded border border-terracotta bg-terracotta/10 p-4">
                  <p className="text-sm font-body text-terracotta font-medium">
                    This event has passed. Registration is closed.
                  </p>
                </div>
              ) : isFull ? (
                <div className="rounded border border-terracotta bg-terracotta/10 p-4">
                  <p className="text-sm font-body text-terracotta font-medium">
                    Fully booked. No seats left.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm font-body text-ink/60">
                    {seatsLeft} seat{seatsLeft === 1 ? "" : "s"} left.
                  </p>
                  <EnquiryForm
                    type="event"
                    eventId={event.id}
                    seatsLeft={seatsLeft}
                    buttonLabel="Register"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
