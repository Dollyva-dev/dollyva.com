"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    title: "Web Development",
    desc: "We build fast, responsive, and scalable websites tailored to your business goals, ensuring a seamless experience across all devices.",
  },
  {
    title: "Mobile App Development",
    desc: "From concept to launch, we create intuitive and high-performance mobile applications that engage users and drive growth.",
  },
  {
    title: "UI/UX Designing",
    desc: "We design visually appealing and user-centered digital experiences that enhance usability, improve engagement, and strengthen your brand.",
  },
  {
    title: "AI Solutions",
    desc: "Leverage the power of artificial intelligence to automate processes, gain valuable insights, and create smarter digital products.",
  },
  {
    title: "Social Media Management",
    desc: "We help businesses grow their online presence through strategic content creation, audience engagement, and data-driven social media campaigns.",
  }
];

export function WhatWeDoSection() {
  const container = useRef<HTMLDivElement>(null);
  const scrollWrapper = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const panels = gsap.utils.toArray<HTMLElement>(".service-panel");
    
    // Clear any previous triggers for fast refresh
    ScrollTrigger.getAll().forEach(st => {
      if (st.vars.id === "what-we-do-main") st.kill();
      if (st.vars.id === "what-we-do-pin-horizontal") st.kill();
      if (st.vars.id === "what-we-do-entrance") st.kill();
    });

    if (!headerWrapperRef.current || !scrollWrapper.current || !container.current) return;

    const header = headerWrapperRef.current;
    
    // Calculate the distance from its natural absolute top-left position to the center of the screen
    const xOffset = window.innerWidth / 2 - (header.offsetLeft + header.offsetWidth / 2);
    const yOffset = window.innerHeight / 2 - (header.offsetTop + header.offsetHeight / 2);

    // Calculate a dynamic scale so the text width takes up 75% of the screen width
    // But cap it between 1.5 and say, 5, just to be safe.
    const targetWidth = window.innerWidth * 0.75;
    const calculatedScale = targetWidth / header.offsetWidth;
    const initialScale = Math.max(1.5, Math.min(calculatedScale, 5));

    // Create a master pinned timeline
    const tlMain = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        pin: true,
        scrub: 1,
        // Scroll distance: 1 screen height for entrance + 3 screen widths for horizontal scroll
        end: () => "+=" + (window.innerHeight + window.innerWidth * 3),
        id: "what-we-do-main"
      }
    });

    // Part 1: Entrance (Text scales down and goes to header position, cards slide up)
    // We use a duration of 1 for the entrance
    tlMain.fromTo(header,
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

    tlMain.fromTo(scrollWrapper.current,
      { opacity: 0, y: window.innerHeight / 2 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.inOut" },
      "<" // Start at the same time as the text animation
    );

    // Part 2: Horizontal Scroll
    // We use a duration of 3 to make it scroll 3 times slower (since it covers 3 screen widths)
    const scrollTween = gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      duration: 3
    });
    tlMain.add(scrollTween);

    // 2. Container Animation for each panel's content
    panels.forEach((panel) => {
      const q = gsap.utils.selector(panel);
      
      gsap.fromTo(q(".service-content"), 
        { 
          y: 150, 
          opacity: 0, 
          scale: 0.85, 
          rotateY: 25 // slight 3D rotation starting position
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left 85%", // trigger when left edge of panel hits 85% of screen width
            end: "center center",
            scrub: 1, // smooth scrub for the reveal
          }
        }
      );

    });

  }, { scope: container });

  return (
    <section 
      ref={container} 
      id="what-we-do" 
      className="relative w-full h-[100svh] bg-transparent overflow-hidden text-zinc-950 flex items-center"
    >
      
      {/* Fixed Section Header */}
      <div ref={headerWrapperRef} className="absolute top-12 left-6 md:left-24 z-20 pointer-events-none transform-gpu flex items-center justify-center">
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 origin-center">
          What We Do.
        </h2>
      </div>

      <div ref={scrollWrapper} className="absolute inset-0 flex h-full w-[500vw] items-center z-10">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="service-panel w-screen h-full flex flex-col justify-center items-center px-6 md:px-24 relative pt-[10vh]"
            style={{ perspective: "1200px" }}
          >
            {/* Glassmorphic Content Card - Strict Fixed size for complete uniformity */}
            <div className="service-content w-[90vw] md:w-[850px] h-[450px] md:h-[500px] flex-none relative z-10 p-8 sm:p-12 md:p-16 rounded-[2.5rem] bg-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] backdrop-blur-xl border border-white/40 flex flex-col justify-center">
              
              {/* Huge Number - Half behind, half visible on the right */}
              <div 
                className="service-number absolute top-1/2 -right-[10%] md:-right-[20%] -translate-y-1/2 text-[200px] md:text-[350px] font-black pointer-events-none select-none -z-10 flex"
              >
                <span style={{ 
                  WebkitTextStroke: "4px rgba(161, 161, 170, 0.3)", // zinc-400 at 30% opacity (lighter)
                  color: "transparent"
                }}>0</span>
                <span style={{ 
                  WebkitTextStroke: "4px rgba(113, 113, 122, 0.8)", // zinc-500 at 80% opacity
                  color: "transparent"
                }}>{index + 1}</span>
              </div>

              <h3 className="relative z-20 text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tighter mb-6 md:mb-8 leading-[1.1] text-zinc-900 line-clamp-2">
                {service.title}
              </h3>
              <p className="relative z-20 text-lg sm:text-xl md:text-2xl text-zinc-700 leading-relaxed max-w-2xl text-pretty font-medium line-clamp-4">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
