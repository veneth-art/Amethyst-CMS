import Link from "next/link"
import {
  getAdminEvents,
  getEventRegistrations,
} from "@/lib/data"
import { updateEnquiryStatusAction } from "@/lib/actions/inbox"

export default async function EventRegistrationsPage({
  params,
}: {
  params: { id: string }
}) {
  const events = await getAdminEvents()
  const event = events.find((e) => e.id === params.id)

  if (!event) {
    return (
      <div className="py-10 text-center">
        <h1 className="font-heading text-2xl font-semibold text-ink">
          Event not found
        </h1>
        <Link href="/admin/events" className="text-amethyst font-body font-medium">
          &larr; Back to events
        </Link>
      </div>
    )
  }

  const registrations = await getEventRegistrations(params.id)
  const seatsLeft = Math.max(0, event.seats - registrations.reduce((sum, r) => sum + (r.guests ?? 0), 0))

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/events"
          className="text-[10px] font-body font-medium text-ink/60 uppercase tracking-widest hover:text-amethyst transition-colors"
        >
          &larr; Back to events
        </Link>
        <h1 className="font-heading text-2xl font-semibold text-ink tracking-tight">
          Registrations — {event.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Seats" value={event.seats} />
        <StatCard label="Registered" value={registrations.length} />
        <StatCard label="Seats left" value={seatsLeft} />
        <StatCard
          label="Status"
          value={event.status === "published" ? "Published" : "Draft"}
        />
      </div>

      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            Registration list
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {registrations.length > 0 ? (
            registrations.map((r) => (
              <RegistrationRow key={r.id} registration={r} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No registrations yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-sand rounded p-5 text-center">
      <p className="text-[10px] font-body font-medium text-ink/50 uppercase tracking-wider">
        {label}
      </p>
      <p className="font-heading text-2xl font-semibold text-ink">{value}</p>
    </div>
  )
}

function RegistrationRow({
  registration,
}: {
  registration: {
    id: string
    name: string
    contact: string
    guests: number | null
    message: string | null
    status: string
    created_at: string
  }
}) {
  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0">
      <div className="flex-1">
        <p className="font-body font-medium text-ink">{registration.name}</p>
        <p className="text-[10px] font-body text-ink/50">
          {registration.contact}
        </p>
        {registration.guests && (
          <p className="text-[10px] font-body text-ink/50">
            {registration.guests} guest{registration.guests !== 1 ? "s" : ""}
          </p>
        )}
        {registration.message && (
          <p className="text-[10px] font-body text-ink/40 italic">
            &quot;{registration.message}&quot;
          </p>
        )}
        <p className="text-[10px] font-body text-ink/40">
          {new Date(registration.created_at).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
          })}
        </p>
      </div>
      <form
        action={updateEnquiryStatusAction}
        className="inline"
        method="POST"
      >
        <input type="hidden" name="id" value={registration.id} />
        <input type="hidden" name="status" value={registration.status} />
        <select
          name="status"
          className="rounded border border-sand bg-white px-2.5 py-1.5 text-[11px] font-body text-ink focus:border-amethyst focus:outline-none"
          defaultValue={registration.status}
        >
          <option value="new">New</option>
          <option value="confirmed">Confirmed</option>
          <option value="closed">Closed</option>
        </select>
        <button
          type="submit"
          className="ml-2 text-[10px] font-body font-medium text-amethyst hover:underline"
        >
          Save
        </button>
      </form>
    </div>
  )
}
