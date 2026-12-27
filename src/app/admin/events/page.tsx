import {
  getAdminEvents,
  type Event,
} from "@/lib/data"
import {
  updateEventAction,
  deleteEventAction,
  createEventAction,
} from "@/lib/actions/events"
import EventsCreateForm from "@/components/admin/events-create-form"
import Link from "next/link"

export default async function AdminEvents() {
  const events = await getAdminEvents()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Events
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Gatherings in the garden — workshops, dinners and talks.
          </p>
        </div>
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-amethyst font-body font-medium text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          View events &rarr;
        </Link>
      </div>

      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Create event
        </h2>
        <EventsCreateForm action={createEventAction} />
      </section>

      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            All events
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {events.length > 0 ? (
            events.map((e) => (
              <EventRow key={e.id} event={e} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No events yet. Create one above.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function EventRow({ event }: { event: Event }) {
  const startsAt = new Date(event.starts_at).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
  })

  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0 group hover:bg-ink/1 transition-colors">
      <div className="flex items-center gap-3 sm:flex-shrink-0">
        <div className="flex-shrink-0 w-14 h-14 rounded border border-sand overflow-hidden bg-ivory">
          {event.poster_path ? (
            <img
              src={event.poster_path}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
              No image
            </div>
          )}
        </div>
        <div>
          <p className="font-body font-medium text-ink">{event.title}</p>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            {event.slug}
          </p>
          <p className="text-[10px] font-body text-ink/50">
            {startsAt} &middot; {event.seats} seats
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3">
        <EditForm event={event} />
        <StatusToggle id={event.id} status={event.status} table="events" />
        <Link
          href={`/admin/events/${event.id}/registrations`}
          className="text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Registrations
        </Link>
        <form
          action={deleteEventAction}
          className="inline"
          method="POST"
          onSubmit={(e) => {
            if (!window.confirm("Delete this event?")) {
              e.preventDefault()
            }
          }}
        >
          <input type="hidden" name="id" value={event.id} />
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

function EditForm({ event }: { event: Event }) {
  return (
    <form action={updateEventAction} className="space-y-2" method="POST">
      <input type="hidden" name="id" value={event.id} />
      <input
        name="slug"
        defaultValue={event.slug}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="title"
        defaultValue={event.title}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="seats"
        type="number"
        defaultValue={event.seats}
        className="w-24 rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="starts_at"
        type="datetime-local"
        defaultValue={new Date(event.starts_at).toISOString().slice(0, 16)}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
      <input
        name="ends_at"
        type="datetime-local"
        defaultValue={new Date(event.ends_at).toISOString().slice(0, 16)}
        className="w-full rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
      />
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
