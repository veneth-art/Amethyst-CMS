import { getAdminEnquiries } from "@/lib/data"
import { updateEnquiryStatusAction } from "@/lib/actions/inbox"
import Link from "next/link"

const TYPE_LABELS: Record<string, string> = {
  table: "Table requests",
  flower: "Flower enquiries",
  event: "Event registrations",
}

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  confirmed: "Confirmed",
  closed: "Closed",
}

export default async function AdminInbox() {
  return <InboxPage />
}

async function InboxPage() {
  // Read searchParams from a client component would be ideal; here we default
  // to all enquiries. Filtering is applied server-side via the URL when linked.
  const enquiries = await getAdminEnquiries()

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Inbox
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Customer enquiries — table, flower and event requests.
          </p>
        </div>
      </div>

      {/* Filters */}
      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-lg font-semibold text-ink mb-4">
          Filter
        </h2>
        <div className="flex flex-wrap gap-4">
          {["table", "flower", "event"].map((type) => (
            <FormFilterLink
              key={type}
              type={type}
              label={TYPE_LABELS[type]}
              count={enquiries.filter((e) => e.type === type).length}
            />
          ))}
          <span className="mx-1 h-4 border-l border-sand" />
          {["new", "confirmed", "closed"].map((status) => (
            <FormFilterLink
              key={status}
              status={status}
              label={STATUS_LABELS[status]}
              count={enquiries.filter((e) => e.status === status).length}
              isStatus
            />
          ))}
        </div>
        <p className="mt-3 text-[10px] text-ink/40 font-body uppercase tracking-widest">
          Total: {enquiries.length} enquiry{enquiries.length !== 1 ? "s" : ""}
        </p>
      </section>

      {/* List */}
      <section className="border border-sand rounded overflow-hidden">
        <div className="border-b border-sand bg-leaf/30 p-4">
          <h2 className="font-heading text-lg font-semibold text-ink">
            Enquiries
          </h2>
        </div>
        <div className="divide-y divide-sand">
          {enquiries.length > 0 ? (
            enquiries.map((e) => (
              <EnquiryRow key={e.id} enquiry={e} />
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-ink/50 font-body">
                No enquiries yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function FormFilterLink({
  type,
  status,
  label,
  count,
  isStatus,
}: {
  type?: string
  status?: string
  label: string
  count: number
  isStatus?: boolean
}) {
  return (
    <Link
      href={`/admin/inbox?${isStatus ? "status" : "type"}=${
        isStatus ? status : type
      }`}
      className="rounded border border-sand bg-white px-3 py-1.5 text-[10px] font-body font-medium text-ink hover:border-amethyst transition-colors whitespace-nowrap"
    >
      {label} <span className="text-ink/30">({count})</span>
    </Link>
  )
}

function EnquiryRow({
  enquiry,
}: {
  enquiry: {
    id: string
    name: string
    contact: string
    type: string
    event_id: string | null
    message: string | null
    status: string
    created_at: string
  }
}) {
  return (
    <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-sand/30 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="font-body font-medium text-ink truncate">{enquiry.name}</p>
        <p className="text-[10px] font-body text-ink/50">{enquiry.contact}</p>
        <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
          {TYPE_LABELS[enquiry.type] ?? enquiry.type}
        </p>
        {enquiry.event_id && (
          <p className="text-[10px] font-body text-ink/50">Event enquiry</p>
        )}
        {enquiry.message && (
          <p className="text-[10px] font-body text-ink/40 italic line-clamp-2">
            &quot;{enquiry.message}&quot;
          </p>
        )}
        <p className="text-[10px] font-body text-ink/40">
          {new Date(enquiry.created_at).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
          })}
        </p>
      </div>
      <div className="flex items-center gap-2 sm:justify-end">
        <span
          className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded text-[9px] font-body font-bold uppercase tracking-wider ${
            enquiry.status === "new"
              ? "bg-terracotta/10 text-terracotta border border-terracotta/30"
              : enquiry.status === "confirmed"
                ? "bg-leaf/10 text-leaf border border-leaf/30"
                : "bg-ink/10 text-ink/60 border border-ink/20"
          }`}
        >
          {STATUS_LABELS[enquiry.status] ?? enquiry.status}
        </span>
        <form
          action={updateEnquiryStatusAction}
          className="inline"
          method="POST"
        >
          <input type="hidden" name="id" value={enquiry.id} />
          <input type="hidden" name="status" value={enquiry.status} />
          <select
            name="status"
            className="rounded border border-sand bg-white px-2 py-1 text-[10px] font-body text-ink focus:border-amethyst focus:outline-none"
            defaultValue={enquiry.status}
          >
            <option value="new">New</option>
            <option value="confirmed">Confirmed</option>
            <option value="closed">Closed</option>
          </select>
          <button
            type="submit"
            className="ml-1.5 text-[10px] font-body font-medium text-amethyst hover:underline"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  )
}
