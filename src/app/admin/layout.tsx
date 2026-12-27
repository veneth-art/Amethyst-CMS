import { getProfile, signOut } from "@/lib/auth"
import Sidebar from "@/components/admin/sidebar"
import Link from "next/link"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default async function AdminLayout({
  children,
}: AdminLayoutProps) {
  const profile = await getProfile()

  if (!profile) {
    // Not logged in: render a minimal shell so login page isn't wrapped in sidebar.
    return <>{children}</>
  }

  return (
    <div className="flex h-screen flex-col lg:flex-row overflow-hidden bg-ivory">
      <Sidebar
        role={profile.role}
        fullName={profile.full_name}
        onLogout={() => {
          signOut()
        }}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-sand bg-ivory/60 backdrop-blur-sm sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
          <div>
            <Link
              href="/admin"
              className="text-[11px] font-body font-bold text-ink/60 uppercase tracking-widest hover:text-amethyst transition-colors"
            >
              Dashboard
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-body font-medium text-ink hover:text-amethyst transition-colors underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              View site
            </Link>
            <Link
              href="/?preview=1"
              className="text-xs font-body font-medium text-amethyst hover:bg-amethyst/10 rounded px-2 py-1 transition-colors border border-amethyst/30"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview drafts
            </Link>
            <button
              onClick={() => {
                signOut()
              }}
              className="text-xs font-body font-medium text-terracotta hover:bg-terracotta/10 rounded px-2 py-1 transition-colors"
            >
              Sign out
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
