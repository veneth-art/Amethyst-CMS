import {
  getAdminJournalPosts,
  type JournalPost,
} from "@/lib/data"
import {
  deleteJournalAction,
  updateJournalAction,
  createJournalAction,
} from "@/lib/actions/journal"
import JournalCreateForm from "@/components/admin/journal-create-form"
import Link from "next/link"

export default async function AdminJournal() {
  const posts = await getAdminJournalPosts()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Journal
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Stories from the garden, boutique and flower shop.
          </p>
        </div>
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View journal &rarr;
        </Link>
      </div>

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Create journal post
        </h2>
        <JournalCreateForm action={createJournalAction} />
      </section>

      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            All posts
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {posts.length > 0 ? (
            posts.map((p) => (
              <PostRow key={p.id} post={p} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No posts yet. Create one above.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function PostRow({ post }: { post: JournalPost }) {
  const publishedAt = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      })
    : "—"

  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0 group hover:bg-ink/1 transition-colors">
      <div className="flex items-center gap-3 sm:flex-shrink-0 min-w-0">
        <div className="flex-shrink-0 w-14 h-14 rounded border border-sand overflow-hidden bg-ivory">
          {post.cover_path ? (
            <img
              src={post.cover_path}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
              No image
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-body font-medium text-ink truncate">{post.title}</p>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            {post.slug}
          </p>
          <p className="text-[10px] font-body text-ink/50">
            {post.author} &middot; {publishedAt}
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3">
        <EditForm post={post} />
        <StatusToggle id={post.id} status={post.status} table="journal_posts" />
        <form
          action={deleteJournalAction}
          className="inline"
          method="POST"
          onSubmit={(e) => {
            if (!window.confirm("Delete this post?")) {
              e.preventDefault()
            }
          }}
        >
          <input type="hidden" name="id" value={post.id} />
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

function EditForm({ post }: { post: JournalPost }) {
  return (
    <form action={updateJournalAction} className="space-y-2" method="POST">
      <input type="hidden" name="id" value={post.id} />
      <input
        name="slug"
        defaultValue={post.slug}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="title"
        defaultValue={post.title}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="author"
        defaultValue={post.author ?? ""}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <div className="space-y-2">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
          Body
        </label>
        <input
          name="body"
          value={JSON.stringify(post.body ?? { type: "doc", content: [] })}
          hidden
        />
      </div>
      <div className="space-y-2 flex items-end">
        <label className="block text-[10px] font-body font-medium text-ink/80 uppercase tracking-wider mb-1">
          Status
        </label>
        <select
          name="status"
          className="w-32 rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
        >
          <option value="draft" selected={post.status === "draft"}>
            Draft
          </option>
          <option value="published" selected={post.status === "published"}>
            Published
          </option>
        </select>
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

  if (table === "journal_posts") {
    const { updateJournalPost } = await import("@/lib/data")
    await updateJournalPost(id, { status })
  } else if (table === "events") {
    const { updateEvent } = await import("@/lib/data")
    await updateEvent(id, { status })
  } else if (table === "bouquets") {
    const { updateBouquet } = await import("@/lib/data")
    await updateBouquet(id, { status })
  } else if (table === "collections") {
    const { updateCollection } = await import("@/lib/data")
    await updateCollection(id, { status })
  }
}
