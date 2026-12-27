import {
  getAdminCollections,
} from "@/lib/data"
import {
  updateCollectionAction,
  deleteCollectionAction,
} from "@/lib/actions/collections"
import CollectionsEditForm from "@/components/admin/collections-edit-form"
import Link from "next/link"

export default async function CollectionEditPage({
  params,
}: {
  params: { id: string }
}) {
  const collections = await getAdminCollections()
  const collection = collections.find((c) => c.id === params.id)

  if (!collection) {
    return (
      <div className="py-10 text-center">
        <h1 className="font-heading text-2xl font-semibold text-ink">
          Collection not found
        </h1>
        <Link
          href="/admin/collections"
          className="text-amethyst font-body font-medium"
        >
          &larr; Back to collections
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/collections"
          className="text-[10px] font-body font-medium text-ink/60 uppercase tracking-widest hover:text-amethyst transition-colors"
        >
          &larr; Back to collections
        </Link>
        <h1 className="font-heading text-2xl font-semibold text-ink tracking-tight">
          Edit {collection.title}
        </h1>
      </div>
      <CollectionsEditForm
        collection={collection}
        onUpdate={updateCollectionAction}
        onDelete={deleteCollectionAction}
      />
    </div>
  )
}
