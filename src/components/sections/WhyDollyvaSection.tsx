"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const reasons = [
  "Innovation First",
  "User-Centered Design",
  "Fast Delivery",
  "Scalable Solutions",
];

export function WhyDollyvaSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".reason-item");
      if (!items.length) return;

      // 1. Set the initial 3D states (Starting HUGE at the BOTTOM)
      gsap.set(items, {
        opacity: 0,
        scale: 2.5,
        y: "100%", // Starts down at the bottom of the screen
        rotationX: -45, // Tilted back
        transformOrigin: "center center -200px",
      });

      // Ensure the very first item is fully visible in focus on load
      gsap.set(items[0], {
        opacity: 1,
        scale: 1,
        y: "0%",
        rotationX: 0,
      });

      // 2. Create the scroll-tied timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=350%", // Pins the section for 3.5x the height of the screen
          scrub: 1, // Smooth scrubbing tied to scrollbar
          pin: true,
        },
      });

      // 3. Sequence the bottom-to-top fly-through animations
      items.forEach((item, i) => {
        if (i < items.length - 1) {
          // Animate the CURRENT item shrinking and floating UP into the ceiling
          tl.to(
            item,
            {
              opacity: 0,
              scale: 0.4, // Shrinks away
              y: "-100%", // Floats up to the top
              rotationX: 45, // Tilts forward into the distance
              duration: 1,
              ease: "power2.inOut",
            },
            i
          );

          // Animate the NEXT item rising from the BOTTOM and scaling down to normal
          tl.to(
            items[i + 1],
            {
              opacity: 1,
              scale: 1,
              y: "0%", // Settles in the center
              rotationX: 0,
              duration: 1,
              ease: "power2.inOut",
            },
            i
          );
        }
      });

      // 4. Animate the bottom progress bar across the entire timeline
      tl.fromTo(
        ".scroll-progress",
        { scaleX: 0 },
        { scaleX: 1, duration: items.length - 1, ease: "none" },
        0
      );
    },
    { scope: container }
  );

  return (
    // Explicitly bg-transparent to inherit whatever background the parent has
    <section ref={container} id="why-dollyva" className="relative w-full bg-transparent">
      
      {/* The sticky container that locks to the screen */}
      <div className="relative h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden [perspective:1000px]">
        
        {/* Section Header (match WhatWeDoSection) */}
        <div className="absolute top-12 left-6 md:left-24 z-20 pointer-events-none transform-gpu flex items-center justify-center">
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 origin-center">
            Why Dollyva.
          </h2>
        </div>

        {/* 3D Typographic Items */}
        <div className="relative flex w-full max-w-7xl items-center justify-center px-6">
          {reasons.map((title, index) => (
            <div
              key={title}
              className="reason-item absolute flex flex-col items-center text-center will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <span className="mb-4 sm:mb-8 font-serif italic text-2xl sm:text-3xl md:text-4xl text-zinc-400">
                0{index + 1}
              </span>
              <h3 className="text-4xl sm:text-6xl md:text-[7rem] lg:text-[8rem] font-black uppercase tracking-tighter text-zinc-950 leading-[0.85] text-balance">
                {title}
              </h3>
            </div>
          ))}
        </div>

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-12 left-1/2 flex w-48 -translate-x-1/2 flex-col items-center gap-4 z-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Scroll to explore
          </span>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-200">
            <div className="scroll-progress h-full w-full origin-left bg-zinc-900" />
          </div>
        </div>
      </div>
    </section>
  );
}