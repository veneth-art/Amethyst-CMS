export const dynamic = "force-dynamic"

import Link from "next/link"
import { getCollections } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import PreviewBanner from "@/components/public/preview-banner"

export default async function Upstairs({
  searchParams,
}: {
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const collections = await getCollections({ preview })

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Upstairs &mdash; Boutique
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              Collections from the upstairs boutique. Each piece is documented
              with its story and gallery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-12">
            Collections
          </h2>
          {collections.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  href={`/upstairs/${collection.slug}`}
                  className="block group"
                >
                  <div className="border border-sand rounded overflow-hidden group-hover:bg-ink/1 transition-colors">
                    {collection.images && Array.isArray(collection.images) && collection.images.length > 0 ? (
                      <ImagePlaceholder
                        src={String(collection.images[0])}
                        alt={collection.title}
                        width={320}
                        height={420}
                        className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <ImagePlaceholder
                        src={null}
                        alt={collection.title}
                        width={320}
                        height={420}
                        className="h-64 w-full object-cover"
                      />
                    )}
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-semibold text-ink group-hover:text-amethyst transition-colors">
                        {collection.title}
                      </h3>
                      {collection.designer && (
                        <p className="text-xs font-body text-amethyst uppercase tracking-wider font-medium mt-1">
                          {collection.designer}
                        </p>
                      )}
                      {collection.season && (
                        <p className="text-sm text-ink/60 font-body mt-2">
                          {collection.season}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState title="No collections yet." hint="Collections appear here once published." />
          )}
        </div>
      </section>
    </div>
  )
}
