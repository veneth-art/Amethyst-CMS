import { getDashboardStats } from "@/lib/data"
import Link from "next/link"

interface StatCardProps {
  label: string
  value: string | number
  note?: string
  href?: string
}

function StatCard({ label, value, note, href }: StatCardProps) {
  const content = (
    <>
      <p className="text-[10px] font-body font-medium text-ink/50 uppercase tracking-wider mb-2">
        {label}
      </p>
      <p className="font-heading text-2xl font-semibold text-ink">{value}</p>
      {note && (
        <p className="mt-2 text-xs font-body text-ink/40">{note}</p>
      )}
    </>
  )

  if (!href) {
    return (
      <div className="border border-sand rounded p-5">{content}</div>
    )
  }

  return (
    <Link
      href={href}
      className="block border border-sand rounded p-5 hover:bg-leaf/10 transition-colors group"
    >
      {content}
    </Link>
  )
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats()

  const quickLinks = [
    { href: "/admin/menu", label: "Update menu", note: "Prices, availability, sold-out" },
    { href: "/admin/specials", label: "Set today's special", note: "Pick a dish and date" },
    { href: "/admin/inbox", label: "Review enquiries", note: "Confirm or close requests" },
  ]

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-ink tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink/60 font-body">
            Overview of the café, boutique and flower shop.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-body text-ink/50 uppercase tracking-wider">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="New enquiries"
          value={stats.newEnquiries}
          href="/admin/inbox"
          note="Awaiting your response"
        />
        <StatCard
          label="Sold out items"
          value={stats.soldOutItems}
          href="/admin/menu"
          note="Mark unavailable dishes"
        />
        <StatCard
          label="Drafts"
          value={stats.draftItems}
          href="/admin/menu"
          note="Content not yet published"
        />
        <StatCard
          label="Next event"
          value={stats.nextEvent ? stats.nextEvent.title : "—"}
          href={stats.nextEvent ? `/admin/events` : "/admin/events"}
          note={
            stats.nextEvent
              ? new Date(stats.nextEvent.starts_at).toLocaleDateString(
                  "en-IN",
                  { day: "numeric", month: "short" }
                )
              : "Nothing scheduled"
          }
        />
      </div>

      {/* Quick links */}
      <section className="border border-sand rounded p-6">
        <h2 className="font-heading text-xl font-semibold text-ink mb-5">
          Quick actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border border-sand rounded p-4 text-left hover:bg-leaf/10 transition-colors group"
            >
              <p className="font-body font-medium text-ink">{link.label}</p>
              <p className="mt-1 text-xs text-ink/50">{link.note}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Next event highlight */}
      {stats.nextEvent && (
        <section className="border border-sand rounded p-6">
          <h2 className="font-heading text-xl font-semibold text-ink mb-4">
            Next event
          </h2>
          <div className="flex items-center gap-5">
            <div className="relative flex-shrink-0 w-24 h-24 rounded border border-sand overflow-hidden bg-ivory">
              {stats.nextEvent.poster_path ? (
                <img
                  src={stats.nextEvent.poster_path}
                  alt={stats.nextEvent.poster_alt ?? stats.nextEvent.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] text-ink/30 font-body uppercase tracking-wider">
                  No image
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-lg font-semibold text-ink">
                {stats.nextEvent.title}
              </h3>
              <p className="mt-1 text-sm text-ink/70 font-body">
                {new Date(stats.nextEvent.starts_at).toLocaleString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <p className="mt-2 text-xs font-body text-ink/50">
                {stats.nextEvent.seats} seats available
              </p>
              <Link
                href={`/events/${stats.nextEvent.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-amethyst font-body font-medium text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on site &rarr;
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
