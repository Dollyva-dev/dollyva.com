import Link from "next/link";

export function Header() {
  return (
    <header className="fixed left-1/2 top-6 z-50 flex w-[calc(100%-2rem)] max-w-max -translate-x-1/2 items-center justify-between rounded-full border border-zinc-200/50 bg-white/70 px-4 py-2 shadow-xl shadow-zinc-200/20 backdrop-blur-md transition-all dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-black/50 sm:w-max sm:gap-12">
      
      {/* Brand / Logo */}
      <Link
        href="/#top"
        className="flex items-center gap-2 pl-2 text-base font-bold tracking-tight text-zinc-900 transition-transform hover:scale-105 dark:text-white"
      >
        <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 shadow-sm" />
        YourSite
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden items-center gap-1 sm:flex">
        {["About", "Features", "Contact"].map((item) => (
          <Link
            key={item}
            className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
            href={`/#${item.toLowerCase()}`}
          >
            {item}
          </Link>
        ))}

        <Link
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          href="/services"
        >
          Services
        </Link>
        <Link
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          href="/portfolio"
        >
          Portfolio
        </Link>
        
        {/* Integrated CTA Button */}
        <Link
          href="/#contact"
          className="ml-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-zinc-900"
        >
          Contact
        </Link>
      </nav>

      {/* Mobile Menu Toggle (Visible only on small screens) */}
      <button className="flex p-2 text-zinc-600 dark:text-zinc-300 sm:hidden">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

    </header>
  );
}