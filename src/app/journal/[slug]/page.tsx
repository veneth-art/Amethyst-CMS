export const dynamic = "force-dynamic"

import Link from "next/link"
import { getJournalPostBySlug } from "@/lib/data"
import ImagePlaceholder from "@/components/public/image-placeholder"
import PreviewBanner from "@/components/public/preview-banner"

// Minimal Tiptap JSON -> text extraction for displaying the article body.
function extractText(node: unknown): string {
  if (!node || typeof node !== "object") return ""
  const n = node as { type?: string; text?: string; content?: unknown }
  if (n.type === "text") return n.text || ""
  if (Array.isArray(n.content)) {
    return n.content.map(extractText).join("")
  }
  if (n.content && typeof n.content === "object") {
    return extractText(n.content)
  }
  return ""
}

export default async function JournalPost({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { preview?: string }
}) {
  const preview = searchParams.preview === "1"
  const post = await getJournalPostBySlug(params.slug, { preview })

  if (!post) {
    return (
      <div className="flex flex-col flex-1">
        <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-heading text-4xl font-semibold text-ink">
              Article not found
            </h1>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/journal" className="text-amethyst font-body font-medium">
              &larr; Back to journal
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const bodyText =
    post.body && typeof post.body === "object" && post.body !== null
      ? extractText(post.body)
      : ""

  return (
    <div className="flex flex-col flex-1">
      <PreviewBanner preview={preview} />
      <section className="bg-ivory border-b border-sand pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-36 lg:pb-44">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight leading-tight">
              {post.title}
            </h1>
            {post.author && (
              <p className="mt-2 text-sm font-body text-amethyst uppercase tracking-wider font-medium">
                By {post.author}
              </p>
            )}
            {post.published_at && (
              <p className="mt-4 text-lg text-ink/80 font-body">
                {new Date(post.published_at).toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {post.cover_path ? (
            <div className="mb-10 rounded border border-sand overflow-hidden">
              <ImagePlaceholder
                src={post.cover_path}
                alt={post.cover_alt ?? post.title}
                width={800}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <article className="prose prose-ink max-w-none text-ink/80 font-body leading-relaxed">
            {bodyText ? (
              bodyText.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))
            ) : (
              <p className="text-ink/60 font-body italic">
                No content added for this article yet.
              </p>
            )}
          </article>
          <Link
            href="/journal"
            className="mt-12 inline-flex items-center gap-1.5 text-amethyst font-body font-medium"
          >
            &larr; Back to journal
          </Link>
        </div>
      </section>
    </div>
  )
}
