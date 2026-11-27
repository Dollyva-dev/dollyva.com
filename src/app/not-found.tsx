import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center bg-transparent px-6 pt-24 pb-16 text-center selection:bg-zinc-900 selection:text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
        Error 404
      </p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tighter text-zinc-950 sm:text-7xl lg:text-8xl leading-[0.95] text-balance">
        Page not{" "}
        <span className="font-serif italic text-zinc-500">found.</span>
      </h1>
      <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-600 sm:text-lg text-pretty">
        The link you followed may be broken or the page may have moved. Let&apos;s
        get you back on track.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <AnimatedButton
          href="/"
          text="Return Home"
          className="bg-zinc-950 px-8 py-4 text-sm uppercase tracking-wider"
        />
      </div>

      <nav
        aria-label="Helpful links"
        className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-zinc-600"
      >
        <Link href="/services" className="transition-colors hover:text-zinc-950">
          Services
        </Link>
        <span className="text-zinc-300" aria-hidden="true">
          &bull;
        </span>
        <Link href="/about" className="transition-colors hover:text-zinc-950">
          Meet the Team
        </Link>
        <span className="text-zinc-300" aria-hidden="true">
          &bull;
        </span>
        <Link href="/#contact" className="transition-colors hover:text-zinc-950">
          Contact Us
        </Link>
      </nav>
    </section>
  );
}
