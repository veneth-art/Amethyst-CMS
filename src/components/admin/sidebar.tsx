"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarItem {
  href: string
  label: string
  role: string[]
}

const NAV_ITEMS: SidebarItem[] = [
  { href: "/admin", label: "Dashboard", role: ["owner", "cafe_manager", "events_editor"] },
  { href: "/admin/menu", label: "Menu", role: ["owner", "cafe_manager"] },
  { href: "/admin/specials", label: "Specials", role: ["owner", "cafe_manager"] },
  { href: "/admin/collections", label: "Collections", role: ["owner"] },
  { href: "/admin/bouquets", label: "Bouquets", role: ["owner"] },
  { href: "/admin/events", label: "Events", role: ["owner", "events_editor"] },
  { href: "/admin/journal", label: "Journal", role: ["owner", "events_editor"] },
  { href: "/admin/locations", label: "Locations", role: ["owner"] },
  { href: "/admin/inbox", label: "Inbox", role: ["owner", "cafe_manager", "events_editor"] },
]

interface SidebarProps {
  role: string
  fullName: string
  onLogout: () => void
}

export default function Sidebar({
  role,
  fullName,
  onLogout,
}: SidebarProps) {
  const pathname = usePathname()
  const items = NAV_ITEMS.filter((item) => item.role.includes(role))

  return (
    <aside
      className="fixed inset-y-0 left-0 z-30 w-64 border-r border-sand bg-leaf text-ink flex flex-col"
      aria-label="Admin navigation"
    >
      <div className="flex items-center gap-2 px-5 py-6 border-b border-sand/60">
        <span className="text-[11px] font-heading font-bold text-ink tracking-tighter uppercase letter-spacing-tight">
          Amethyst
        </span>
        <span className="text-[9px] uppercase tracking-widest text-amethyst font-body font-bold">
          admin
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {items.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-body transition-colors ${
                  active
                    ? "bg-amethyst text-white"
                    : "text-ink/70 hover:bg-ink/5 hover:text-amethyst"
                }`}
              >
                <span className="w-5 text-center text-ink/40">
                  {item.href === "/admin"
                    ? "●"
                    : item.href === "/admin/menu"
                      ? "≡"
                      : item.href === "/admin/specials"
                        ? "⊙"
                        : item.href === "/admin/inbox"
                          ? "✉"
                          : "○"}
                </span>
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-sand/60 p-4">
        <div className="px-3">
          <p className="text-[11px] font-body font-medium text-ink">{fullName}</p>
          <p className="text-[10px] font-body text-ink/50 uppercase tracking-wider">
            {role.replace("_", " ")}
          </p>
        </div>
        <button
          onClick={onLogout}
          className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-sand text-sm font-body text-ink/70 hover:bg-ink/5 transition-colors"
        >
          <span className="w-4 text-center">⎋</span>
          Sign out
        </button>
      </div>
    </aside>
  )
}
