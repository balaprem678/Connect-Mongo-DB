import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950 text-white shadow-lg">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-6"
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-white"
          aria-label="Brand home"
        >
          Logo
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-200 transition-colors hover:text-indigo-400"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-slate-200 transition-colors hover:text-indigo-400"
          >
            About
          </Link>
          <Link
            href="/services"
            className="text-sm font-medium text-slate-200 transition-colors hover:text-indigo-400"
          >
            Services
          </Link>
          <Link
            href="/contacts"
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
