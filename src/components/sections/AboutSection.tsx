"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          [headingRef.current, textRef.current],
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
              id: "about-simple-mobile",
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} id="about" className="w-full bg-transparent">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 sm:py-32">
        <h2 ref={headingRef} className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 text-center">About.</h2>
        <p ref={textRef} className="mt-8 max-w-3xl text-center text-lg font-medium leading-relaxed text-zinc-600 sm:text-xl text-pretty">
          Dollyva is a digital solutions company focused on helping businesses transform ideas into impactful digital products. We combine creativity, technology, and innovation to deliver solutions that drive growth, improve efficiency, and create meaningful user experiences.
        </p>
      </div>
    </section>
  );
}
