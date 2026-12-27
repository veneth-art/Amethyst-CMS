export const dynamic = "force-dynamic"

import Link from "next/link"
import { getLocations } from "@/lib/data"

export default async function Visit() {
  const locations = await getLocations()

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Visit us
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              All three spaces are on Whites Road, Royapettah, Chennai.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-12">
            Spaces &amp; hours
          </h2>
          {locations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {locations.map((location) => (
                <article
                  key={location.id}
                  className="border border-sand rounded p-6 text-center"
                >
                  <div className="aspect-square rounded-full border border-sand bg-leaf/10 flex items-center justify-center mx-auto mb-4 w-16 h-16">
                    <span className="text-leaf font-heading font-bold text-xl">
                      {location.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-ink mb-2">
                    {location.name}
                  </h3>
                  <p className="text-sm text-ink/70 font-body mb-4 leading-relaxed">
                    {location.address}
                  </p>
                  <dl className="text-left text-xs font-body text-ink/60 space-y-1">
                    <div className="flex justify-between">
                      <dt>Open</dt>
                      <dd>{location.opens_at}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Close</dt>
                      <dd>{location.closes_at}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Daily</dt>
                      <dd className="font-medium text-ink">Yes</dd>
                    </div>
                  </dl>
                  {location.phone && (
                    <p className="mt-4 text-sm font-body text-amethyst font-medium">
                      {location.phone}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-ink/60 font-body">No locations listed yet.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-leaf/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded border border-sand bg-leaf p-8 sm:p-12 text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink mb-6">
              Get in touch
            </h2>
            <p className="text-base text-ink/80 font-body mb-6">
              Questions about the café, boutique or flower shop? Drop us a line.
            </p>
            <p className="text-base text-ink/60 font-body mb-8">
              Whats Road, Royapettah, Chennai 600 014
            </p>
            <Link
              href="/wild-garden"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-amethyst text-amethyst text-sm font-medium hover:bg-amethyst hover:text-white transition-colors"
            >
              Request a table
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
