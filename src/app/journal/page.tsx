export const dynamic = "force-dynamic"

import { getJournalPosts } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import EmptyState from "@/components/public/empty-state"
import PreviewBanner from "@/components/public/preview-banner"

export default async function Journal({
  searchParams,
}: {
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const posts = await getJournalPosts({ preview })

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              Journal
            </h1>
            <p className="mt-6 max-w-2xl mx-auto sm:mx-0 sm:text-left text-lg sm:text-xl text-ink/80 font-body leading-relaxed">
              Stories from the garden, the boutique and the flower shop.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-ink mb-12">
            Stories
          </h2>
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="border border-sand rounded overflow-hidden group hover:bg-ink/1 transition-colors"
                >
                  <div className="h-56">
                    {post.cover_path ? (
                      <ImagePlaceholder
                        src={post.cover_path}
                        alt={post.cover_alt ?? post.title}
                        width={320}
                        height={240}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <ImagePlaceholder
                        src={null}
                        alt={post.cover_alt ?? post.title}
                        width={320}
                        height={240}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-body text-amethyst uppercase tracking-wider font-medium">
                      Journal
                    </p>
                    {post.published_at && (
                      <p className="text-xs text-ink/50 font-body mt-1 mb-3">
                        {new Date(post.published_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    )}
                    <h3 className="font-heading text-lg font-semibold text-ink group-hover:text-amethyst transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState title="No journal posts yet." hint="Stories appear here once published." />
          )}
        </div>
      </section>
    </div>
  )
}
