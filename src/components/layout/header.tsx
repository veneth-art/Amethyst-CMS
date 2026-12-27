import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/wild-garden", label: "Café" },
  { href: "/upstairs", label: "Boutique" },
  { href: "/bloom", label: "Flowers" },
  { href: "/events", label: "Events" },
  { href: "/journal", label: "Journal" },
  { href: "/visit", label: "Visit" },
];

export default function Header() {
  return (
    <header className="border-b border-sand bg-ivory/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Amethyst home"
          >
            <span className="font-heading text-2xl font-semibold text-ink tracking-tight">
              Amethyst
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amethyst font-body font-medium">
              concept
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-body">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-ink/80 hover:text-amethyst transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border border-sand text-ink text-xs font-medium hover:bg-leaf hover:text-white transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
