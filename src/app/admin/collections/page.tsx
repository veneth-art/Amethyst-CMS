import {
  getAdminCollections,
  type Collection,
} from "@/lib/data"
import {
  updateCollectionStatus,
  deleteCollectionAction,
  createCollectionAction,
} from "@/lib/actions/collections"
import CollectionsCreateForm from "@/components/admin/collections-create-form"
import Link from "next/link"

export default async function AdminCollections() {
  const collections = await getAdminCollections()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Collections
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Gallery collections for the Upstairs boutique.
          </p>
        </div>
        <Link
          href="/upstairs"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View boutique &rarr;
        </Link>
      </div>

      {/* Create form */}
      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Create collection
        </h2>
        <CollectionsCreateForm action={createCollectionAction} state={null} />
      </section>

      {/* List */}
      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            All collections
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {collections.length > 0 ? (
            collections.map((c) => (
              <CollectionRow key={c.id} collection={c} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No collections yet. Create one above.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function CollectionRow({ collection }: { collection: Collection }) {
  const images: string[] = Array.isArray(collection.images)
    ? collection.images.filter((i): i is string => typeof i === "string")
    : []

  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0 group hover:bg-ink/1 transition-colors">
      <div className="flex items-center gap-3 sm:flex-shrink-0">
        <div className="flex-shrink-0 w-14 h-14 rounded border border-sand overflow-hidden bg-ivory">
          {images.length > 0 ? (
            <img
              src={images[0]}
              alt={collection.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
              No image
            </div>
          )}
        </div>
        <div>
          <p className="font-body font-medium text-ink">{collection.title}</p>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            {collection.slug}
          </p>
          {collection.designer && (
            <p className="text-[10px] font-body text-amethyst uppercase tracking-wider font-medium mt-0.5">
              {collection.designer}
            </p>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3">
        <Link
          href={`/admin/collections/${collection.id}`}
          className="text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Edit gallery & story
        </Link>
        <form
          action={updateCollectionStatus}
          className="inline"
          method="POST"
        >
          <input type="hidden" name="id" value={collection.id} />
          <input type="hidden" name="status" value={collection.status} />
          <button
            type="submit"
            className={`px-3 py-1.5 rounded text-[10px] font-body font-bold uppercase tracking-wider transition-colors ${
              collection.status === "published"
                ? "bg-leaf text-white"
                : "border border-sand text-ink/60"
            }`}
          >
            {collection.status === "published" ? "Published" : "Draft"}
          </button>
        </form>
        <form
          action={deleteCollectionAction}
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
            className="text-[10px] font-body font-medium text-terracotta hover:underline"
          >
            Delete
          </button>
        </form>
      </div>
    </div>
  )
}
