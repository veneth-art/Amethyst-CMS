export const dynamic = "force-dynamic"

import { getBouquets } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import EnquiryForm from "@/components/public/enquiry-form"
import PreviewBanner from "@/components/public/preview-banner"

const DEMO_NOTICE =
  "Demo form. No booking or order is made. Please do not enter real personal details."

export default async function Bloom({
  searchParams,
}: {
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const bouquets = await getBouquets({ preview })

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Bloom &mdash; Flowers
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              Bouquets for every occasion, priced from their starting point.
              Enquire below and the Bloom team will get back to you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-12">
            Bouquets
          </h2>
          {bouquets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {bouquets.map((bouquet) => (
                <article
                  key={bouquet.id}
                  className="border border-sand rounded p-6"
                >
                  <div className="mb-4">
                    <ImagePlaceholder
                      src={bouquet.image_path ?? null}
                      alt={bouquet.image_alt ?? bouquet.name}
                      width={320}
                      height={320}
                      className="h-64 w-full object-cover rounded border border-sand"
                    />
                    {!bouquet.image_path && (
                      <p className="mt-2 text-xs text-ink/40 font-body">
                        No image set for this bouquet.
                      </p>
                    )}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-ink mb-1">
                    {bouquet.name}
                  </h3>
                  {bouquet.occasion && (
                    <p className="text-xs font-body text-amethyst uppercase tracking-wider font-medium mb-3">
                      {bouquet.occasion}
                    </p>
                  )}
                  <p className="font-heading font-semibold text-lg text-ink mb-4">
                    From ₹{bouquet.starting_price?.toLocaleString() ?? "0"}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState title="No bouquets yet." hint="Bouquets appear here once published." />
          )}
        </div>
      </section>

      <section className="py-16 bg-leaf/5">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-2">
            Flower enquiry
          </h2>
          <p className="text-sm text-ink/60 font-body mb-8">
            {DEMO_NOTICE}
          </p>
          <EnquiryForm type="flower" buttonLabel="Send enquiry" />
        </div>
      </section>
    </div>
  )
}
