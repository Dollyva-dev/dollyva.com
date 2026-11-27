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
  const container = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Setup animations only for viewports >= 1024px (desktop/tablet landscape)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Clear any previous triggers for fast refresh
        ScrollTrigger.getAll().forEach(st => {
          if (st.vars.id === "why-dollyva-main") st.kill();
        });

        const items = gsap.utils.toArray<HTMLElement>(".reason-item");
        if (!items.length || !headerWrapperRef.current || !container.current) return;

        const header = headerWrapperRef.current;

        // Calculate the distance from its natural absolute top-left position to the center of the screen
        const xOffset = window.innerWidth / 2 - (header.offsetLeft + header.offsetWidth / 2);
        const yOffset = window.innerHeight / 2 - (header.offsetTop + header.offsetHeight / 2);

        // Calculate a dynamic scale so the text width takes up 75% of the screen width
        const targetWidth = window.innerWidth * 0.75;
        const calculatedScale = targetWidth / header.offsetWidth;
        const initialScale = Math.max(1.5, Math.min(calculatedScale, 5));

        // 1. Set the initial 3D states (Starting HUGE at the BOTTOM)
        gsap.set(items, {
          opacity: 0,
          scale: 2.5,
          y: "100%", // Starts down at the bottom of the screen
          rotationX: -45, // Tilted back
          transformOrigin: "center center -200px",
        });

        // 2. Create the scroll-tied timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "+=400%", // Pins the section for 4x the height of the screen (to accommodate entrance)
            scrub: 1, // Smooth scrubbing tied to scrollbar
            pin: true,
            id: "why-dollyva-main",
          },
        });

        // Part 1: Entrance (Header scales down & item 0 flies in)
        tl.fromTo(header,
          {
            scale: initialScale,
            x: xOffset,
            y: yOffset,
          },
          {
            scale: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power2.inOut",
          }
        );

        tl.fromTo(items[0],
          {
            opacity: 0,
            scale: 2.5,
            y: "100%",
            rotationX: -45,
          },
          {
            opacity: 1,
            scale: 1,
            y: "0%",
            rotationX: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          "<" // start together
        );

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
              1 + i // starts after entrance phase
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
              1 + i // starts after entrance phase
            );
          }
        });

        // 4. Animate the bottom progress bar across the entire timeline
        tl.fromTo(
          ".scroll-progress",
          { scaleX: 0 },
          { scaleX: 1, duration: items.length, ease: "none" },
          0
        );
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".reason-item");
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none",
                id: `why-dollyva-mobile-${index}`,
              },
            }
          );
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: container }
  );

  return (
    // Explicitly bg-transparent to inherit whatever background the parent has
    <section ref={container} id="why-dollyva" className="relative w-full bg-transparent">
      
      {/* The sticky container that locks to the screen */}
      <div className="relative h-auto lg:h-[100svh] motion-reduce:lg:h-auto w-full flex flex-col items-center justify-start sm:justify-center overflow-hidden [perspective:1000px] pt-4 pb-12 lg:py-0 motion-reduce:lg:py-20">
        
        {/* Section Header */}
        <div 
          ref={headerWrapperRef} 
          className="relative lg:absolute motion-reduce:lg:relative top-0 lg:top-12 motion-reduce:lg:top-0 left-0 lg:left-24 motion-reduce:lg:left-0 z-20 flex items-center justify-center lg:justify-start motion-reduce:lg:justify-center w-full lg:w-auto mb-8 lg:mb-0 motion-reduce:lg:mb-12"
        >
          <h2 className="text-5xl lg:text-7xl font-semibold tracking-tighter text-zinc-900 origin-center text-center lg:text-left px-6 lg:px-0">
            Why Dollyva.
          </h2>
        </div>

        {/* 3D Typographic Items */}
        <div className="relative flex flex-col lg:flex-row motion-reduce:lg:flex-col w-full max-w-7xl items-stretch lg:items-center justify-start lg:justify-center gap-8 lg:gap-0 motion-reduce:lg:gap-12 px-6">
          {reasons.map((title, index) => (
            <div
              key={title}
              className="reason-item relative lg:absolute motion-reduce:lg:relative flex flex-col items-center text-center will-change-transform w-full mb-6 lg:mb-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div 
                aria-hidden="true"
                className="mb-2 lg:mb-8 text-4xl lg:text-6xl font-black pointer-events-none select-none flex"
              >
                <span style={{ 
                  WebkitTextStroke: "2px rgba(161, 161, 170, 0.3)",
                  color: "transparent"
                }}>0</span>
                <span style={{ 
                  WebkitTextStroke: "2px rgba(113, 113, 122, 0.8)",
                  color: "transparent"
                }}>{index + 1}</span>
              </div>
              <h3 className="text-3xl md:text-6xl lg:text-[8rem] motion-reduce:lg:text-6xl font-black uppercase tracking-tighter text-zinc-950 leading-[0.85] text-balance">
                {title}
              </h3>
            </div>
          ))}
        </div>

        {/* Scroll Progress Indicator */}
        <div aria-hidden="true" className="hidden lg:flex motion-reduce:hidden absolute bottom-12 left-1/2 w-48 -translate-x-1/2 flex-col items-center gap-4 z-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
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