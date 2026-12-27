"use client"

import { useActionState } from "react"

interface CollectionLike {
  id: string
  title: string
  slug: string
  designer: string | null
  season: string | null
  status: "draft" | "published"
  images: unknown
  story: unknown
}

interface CollectionsEditFormProps {
  collection: CollectionLike
  onUpdate: (fd: FormData) => Promise<{ ok: boolean; message: string }>
  onDelete: (fd: FormData) => Promise<void>
}

export default function CollectionsEditForm({
  collection,
  onUpdate,
  onDelete,
}: CollectionsEditFormProps) {
  const images: string[] = Array.isArray(collection.images)
    ? collection.images.filter((i): i is string => typeof i === "string")
    : []
  const story = (collection.story as Record<string, unknown> | null) ?? {}

  const [state, formAction] = useActionState(
    (_s: { ok: boolean; message: string } | null, fd: FormData) =>
      onUpdate(fd),
    null
  )

  return (
    <div className="space-y-8">
      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Gallery
        </h2>
        <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider mb-4">
          Gallery images for the boutique grid.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {images.length > 0 ? (
            images.map((url, i) => (
              <div key={i} className="aspect-square rounded border border-sand overflow-hidden bg-ivory">
                <img
                  src={url}
                  alt="Gallery"
                  className="w-full h-full object-cover"
                />
              </div>
            ))
          ) : (
            <p className="col-span-full text-[10px] text-ink/40 font-body italic">
              No gallery images yet.
            </p>
          )}
        </div>
        <p className="text-[10px] text-ink/40 font-body italic">
          Image upload management comes in the next phase. Current images
          display above.
        </p>
      </section>

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Story
        </h2>
        <form action={formAction} className="space-y-5" method="POST">
          <input type="hidden" name="id" value={collection.id} />
          <div className="space-y-2">
            <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
              Intro
            </label>
            <textarea
              name="story_intro"
              defaultValue={String(story.intro ?? "")}
              rows={3}
              className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
              Details
            </label>
            <textarea
              name="story_details"
              defaultValue={String(story.details ?? "")}
              rows={5}
              className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
                Designer
              </label>
              <input
                name="designer"
                defaultValue={collection.designer ?? ""}
                className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider">
                Season
              </label>
              <input
                name="season"
                defaultValue={collection.season ?? ""}
                className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
              />
            </div>
          </div>
          <div className="space-y-2 flex items-end">
            <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
              Status
            </label>
            <select
              name="status"
              className="w-full rounded border border-sand bg-white px-4 py-3 text-ink font-body focus:border-amethyst focus:outline-none"
            >
              <option value="draft" selected={collection.status === "draft"}>
                Draft
              </option>
              <option value="published" selected={collection.status === "published"}>
                Published
              </option>
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-leaf px-5 py-3 text-white text-sm font-body font-medium hover:bg-amethyst transition-colors"
          >
            Save changes
          </button>
          {state && !state.ok && (
            <p className="text-[10px] text-terracotta font-medium">
              {state.message}
            </p>
          )}
        </form>
      </section>

      <section className="border border-sand rounded p-6 bg-terracotta/10">
        <h2 className="font-heading text-xl font-semibold text-terracotta mb-3">
          Delete collection
        </h2>
        <p className="text-sm text-terracotta/80 font-body mb-4">
          This cannot be undone. Published collections will disappear from the
          boutique.
        </p>
        <form
          action={onDelete}
          className="inline"
          method="POST"
          onSubmit={(e) => {
            if (!window.confirm("Delete this collection?")) {
              e.preventDefault()
            }
          }}
        >
          <input type="hidden" name="id" value={collection.id} />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-terracotta px-5 py-3 text-terracotta text-sm font-body font-medium hover:bg-terracotta hover:text-white transition-colors"
          >
            Delete collection
          </button>
        </form>
      </section>
    </div>
  )
}
