export const dynamic = "force-dynamic"

import Link from "next/link"
import { getCollectionBySlug } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import PreviewBanner from "@/components/public/preview-banner"

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const collection = await getCollectionBySlug(params.slug, { preview })

  if (!collection) {
    return (
      <div className="flex flex-col flex-1">
        <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-heading text-4xl font-semibold text-ink">
              Collection not found
            </h1>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/upstairs" className="text-amethyst font-body font-medium">
              &larr; Back to collections
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const images: string[] = Array.isArray(collection.images)
    ? collection.images.filter(
        (img): img is string => typeof img === "string"
      )
    : []

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              {collection.title}
            </h1>
            {collection.designer && (
              <p className="mt-2 text-sm font-body text-amethyst uppercase tracking-wider font-medium">
                {collection.designer}
              </p>
            )}
            {collection.season && (
              <p className="mt-4 text-lg text-ink/80 font-body">
                {collection.season}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-ink mb-6">
                Story
              </h2>
              {collection.story &&
              typeof collection.story === "object" &&
              collection.story !== null ? (
                <div className="prose prose-ink max-w-none text-ink/80 font-body leading-relaxed">
                  {String((collection.story as Record<string, unknown>).intro || "") && (
                    <p>{String((collection.story as Record<string, unknown>).intro)}</p>
                  )}
                  {String((collection.story as Record<string, unknown>).details || "") && (
                    <p>{String((collection.story as Record<string, unknown>).details)}</p>
                  )}
                </div>
              ) : (
                <p className="text-ink/60 font-body">
                  No story added for this collection yet.
                </p>
              )}
              <Link
                href="/upstairs"
                className="mt-8 inline-flex items-center gap-1.5 text-amethyst font-body font-medium"
              >
                &larr; Back to collections
              </Link>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-ink mb-6">
                Gallery
              </h2>
              {images.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {images.map((src, i) => (
                    <div key={i} className="aspect-square rounded border border-sand overflow-hidden">
                      <ImagePlaceholder
                        src={src}
                        alt={`${collection.title} image ${i + 1}`}
                        width={320}
                        height={320}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No gallery images yet."
                  hint="Images appear here once uploaded."
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
