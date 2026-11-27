"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export default function ComingSoonPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          ".char",
          { y: "110%", skewY: 5, opacity: 0 },
          { y: "0%", skewY: 0, opacity: 1, duration: 1.2, stagger: 0.05, ease: "power4.out" }
        )
        .fromTo(
          ".subtitle",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          ".action-btn",
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" },
          "-=0.6"
        );
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  const words = ["COMING", "SOON"];

  return (
    <div 
      ref={container} 
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-white pt-20 lg:pt-0 selection:bg-zinc-900 selection:text-white"
    >
      {/* Background pattern */}
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Animated Title */}
        <h1 className="flex flex-wrap justify-center overflow-hidden text-5xl sm:text-8xl md:text-[8rem] lg:text-[12rem] leading-none uppercase font-black tracking-tighter text-zinc-950">
          <span className="sr-only">Coming Soon</span>
          {words.map((word, wordIndex) => (
            <span aria-hidden="true" key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0">
              {word.split("").map((char, charIndex) => (
                <span
                  key={charIndex}
                  className="char inline-block"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <div className="mt-6 sm:mt-12 overflow-hidden">
          <p className="subtitle max-w-2xl text-base sm:text-xl md:text-2xl font-medium leading-relaxed text-zinc-600 text-pretty">
            We are working on something extraordinary. Our portfolio is currently being curated to showcase our best work. Check back soon.
          </p>
        </div>

        {/* Action Button */}
        <div className="action-btn mt-10 sm:mt-16">
          <AnimatedButton
            href="/"
            text="Return Home"
            className="bg-zinc-950 px-8 py-4 text-sm uppercase tracking-wider"
          />
        </div>
      </div>
    </div>
  );
}
