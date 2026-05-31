"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function HeroSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      // Pause timeline initially
      const tl = gsap.timeline({ 
        defaults: { ease: "power4.out" },
        paused: true
      });

      tl.fromTo(
        ".hero-text",
        { y: "110%", skewY: 2 },
        { y: "0%", skewY: 0, duration: 1.2, stagger: 0.15 },
        "+=0.2" // Slight delay on initial load
      ).fromTo(
        ".hero-desc",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.8"
      );

      // Play when loading is done
      const handleAppLoaded = () => {
        tl.play();
      };
      
      window.addEventListener("app-loaded", handleAppLoaded);
      
      // Cleanup
      return () => {
        window.removeEventListener("app-loaded", handleAppLoaded);
      };
    },
    { scope: container }
  );

  return (
    <section 
      ref={container} 
      className="relative w-full h-[100svh] flex flex-col items-center justify-center bg-transparent overflow-hidden selection:bg-zinc-900 selection:text-white"
    >
      {/* Faded architectural grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main content wrapper - pt-12 shifts the optical center down slightly to accommodate your fixed header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-12 flex flex-col items-center text-center">
        
        {/* Masking containers for reveal animation */}
        <h1 className="flex flex-col items-center gap-2 text-balance text-6xl font-medium tracking-tighter text-zinc-950 sm:text-8xl md:text-[8.5rem] leading-none">
          <div className="overflow-hidden pb-2">
            <span className="hero-text block leading-[0.85]">Ideas deserve</span>
          </div>
          <div className="overflow-hidden pb-2">
            {/* The italic serif cut breaks up the blocky sans-serif for that premium editorial feel */}
            <span className="hero-text block leading-[0.85] text-zinc-400 italic font-serif">better than</span>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="hero-text block leading-[0.85]">ordinary.</span>
          </div>
        </h1>

        <p className="hero-desc mt-8 max-w-xl text-pretty text-lg font-medium leading-relaxed text-zinc-500 sm:text-xl">
          We create digital products that challenge expectations, inspire users, and accelerate growth.
        </p>
      </div>
    </section>
  );
}