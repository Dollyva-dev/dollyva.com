"use client";

import { useEffect } from "react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center bg-transparent px-6 pt-24 pb-16 text-center selection:bg-zinc-900 selection:text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
        Something Went Wrong
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-zinc-950 sm:text-6xl lg:text-7xl leading-[0.98] text-balance">
        An unexpected error{" "}
        <span className="font-serif italic text-zinc-500">occurred.</span>
      </h1>
      <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-600 sm:text-lg text-pretty">
        We hit a snag loading this page. Try reloading the view, or head back to
        the homepage.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <AnimatedButton
          onClick={() => retry()}
          text="Try Again"
          className="bg-zinc-950 px-8 py-4 text-sm uppercase tracking-wider"
        />
        <AnimatedButton
          href="/"
          text="Return Home"
          variant="light"
          className="border-zinc-300 bg-white px-8 py-4 text-sm uppercase tracking-wider"
        />
      </div>
    </section>
  );
}
