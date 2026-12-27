import {
  getAdminBouquets,
  type Bouquet,
} from "@/lib/data"
import {
  updateBouquetAction,
  deleteBouquetAction,
  createBouquetAction,
} from "@/lib/actions/bouquets"
import BouquetsCreateForm from "@/components/admin/bouquets-create-form"
import Link from "next/link"

export default async function AdminBouquets() {
  const bouquets = await getAdminBouquets()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Bouquets
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Flower bouquets for the Bloom shop.
          </p>
        </div>
        <Link
          href="/bloom"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View flower shop &rarr;
        </Link>
      </div>

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Create bouquet
        </h2>
        <BouquetsCreateForm action={createBouquetAction} />
      </section>

      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            All bouquets
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {bouquets.length > 0 ? (
            bouquets.map((b) => (
              <BouquetRow key={b.id} bouquet={b} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No bouquets yet. Create one above.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function BouquetRow({ bouquet }: { bouquet: Bouquet }) {
  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0 group hover:bg-ink/1 transition-colors">
      <div className="flex items-center gap-3 sm:flex-shrink-0">
        <div className="flex-shrink-0 w-14 h-14 rounded border border-sand overflow-hidden bg-ivory">
          {bouquet.image_path ? (
            <img
              src={bouquet.image_path}
              alt={bouquet.image_alt ?? bouquet.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
              No image
            </div>
          )}
        </div>
        <div>
          <p className="font-body font-medium text-ink">{bouquet.name}</p>
          {bouquet.occasion && (
            <p className="text-[10px] font-body text-amethyst uppercase tracking-wider font-medium mt-0.5">
              {bouquet.occasion}
            </p>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3">
        <EditForm bouquet={bouquet} />
        <StatusToggle id={bouquet.id} status={bouquet.status} table="bouquets" />
        <form
          action={deleteBouquetAction}
          className="inline"
          method="POST"
          onSubmit={(e) => {
            if (!window.confirm("Delete this bouquet?")) {
              e.preventDefault()
            }
          }}
        >
          <input type="hidden" name="id" value={bouquet.id} />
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

function EditForm({ bouquet }: { bouquet: Bouquet }) {
  return (
    <form action={updateBouquetAction} className="space-y-2" method="POST">
      <input type="hidden" name="id" value={bouquet.id} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          name="name"
          defaultValue={bouquet.name}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
        <input
          name="starting_price"
          type="number"
          step="0.01"
          defaultValue={bouquet.starting_price ?? ""}
          className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        />
      </div>
      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Save
        </button>
      </div>
    </form>
  )
}

function StatusToggle({
  id,
  status,
  table,
}: {
  id: string
  status: "draft" | "published"
  table: string
}) {
  return (
    <form
      action={updateGenericStatus}
      className="inline"
      method="POST"
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="table" value={table} />
      <button
        type="submit"
        className={`px-3 py-1.5 rounded text-[10px] font-body font-bold uppercase tracking-wider transition-colors ${
          status === "published"
            ? "bg-leaf text-white"
            : "border border-sand text-ink/60"
        }`}
      >
        {status === "published" ? "Published" : "Draft"}
      </button>
    </form>
  )
}

async function updateGenericStatus(formData: FormData) {
  "use server"
  const id = formData.get("id") as string
  const status = formData.get("status") as "draft" | "published"
  const table = formData.get("table") as string

  if (table === "events") {
    const { updateEvent } = await import("@/lib/data")
    await updateEvent(id, { status })
  } else if (table === "bouquets") {
    const { updateBouquet } = await import("@/lib/data")
    await updateBouquet(id, { status })
  } else if (table === "collections") {
    const { updateCollection } = await import("@/lib/data")
    await updateCollection(id, { status })
  } else if (table === "journal_posts") {
    const { updateJournalPost } = await import("@/lib/data")
    await updateJournalPost(id, { status })
  }
}
