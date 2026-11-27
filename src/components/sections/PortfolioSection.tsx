"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// =========================================================
// FUTURE PROJECTS: Simply add or edit objects in this array.
// The layout and scroll heights scale automatically.
// =========================================================
const projects = [
  {
    title: "Three Zero Five 305",
    category: "Branding / Web Experience",
    year: "2026",
    bgClass: "bg-zinc-950",
    textClass: "text-white",
    desc: "A gritty visual identity framework and immersive web platform engineered for a modern rock collective, emphasizing raw textures and high-contrast styling.",
  },
  {
    title: "Apex E-Commerce",
    category: "Web Development / UI Design",
    year: "2026",
    bgClass: "bg-zinc-900",
    textClass: "text-white",
    desc: "A high-performance headless digital storefront built for speed, boasting micro-interactions and seamless checkout flows.",
  },
  {
    title: "Nova Mobile App",
    category: "Mobile App Development",
    year: "2025",
    bgClass: "bg-zinc-200",
    textClass: "text-zinc-950",
    desc: "A minimalist wellness and mindfulness application utilizing AI predictive mechanics to customize user interfaces.",
  },
  {
    title: "Aether Branding",
    category: "UI/UX Designing",
    year: "2026",
    bgClass: "bg-zinc-100",
    textClass: "text-zinc-950",
    desc: "Complete visual identity system and interactive design framework developed for a Web3 tech incubator.",
  },
  {
    title: "Pulse Analytics",
    category: "AI Solutions",
    year: "2025",
    bgClass: "bg-zinc-950",
    textClass: "text-zinc-100",
    desc: "Real-time user behavior tracking software wrapped in a highly polished, interactive dashboard environment.",
  },
];

export function PortfolioSection() {
  const container = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const introBlockRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const rightItems = gsap.utils.toArray<HTMLElement>(".project-right-item");
      const leftDetails = gsap.utils.toArray<HTMLElement>(".project-left-detail");

      if (!rightItems.length) return;

      const mm = gsap.matchMedia();

      // Only run timelines and scroll animations on desktop (>= 1024px)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Load animation for intro
        const loadTl = gsap.timeline({ paused: true });
        loadTl.fromTo(
          ".portfolio-hero-text",
          { y: "100%", skewY: 3 },
          { y: "0%", skewY: 0, duration: 1.2, ease: "power4.out", stagger: 0.15 }
        ).fromTo(
          ".portfolio-hero-desc",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        );

        // Master ScrollTrigger setup to pin the section
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            // Adds exactly 1 extra screen height (+100%) for the top text reveal phase before sliding panels begin
            end: `+=${(projects.length + 1) * 100}%`,
            pin: true,
            scrub: 1,
            id: "portfolio-scroll",
          },
        });

        // --- PHASE 1: Top Typography Intro Outro ---
        // Fades and slides the intro statement up into the screen ceiling
        tl.to(introBlockRef.current, {
          opacity: 0,
          y: -120,
          duration: 1,
          ease: "power2.inOut",
        });

        // Simultaneously brings the master split content view up into center frame
        tl.fromTo(
          contentWrapperRef.current,
          { y: "100vh" },
          { y: "0vh", duration: 1, ease: "power2.inOut" },
          "<" // Starts exactly alongside the intro text fade
        );

        // --- PHASE 2: Split Panel Rotations ---
        // Initial state setup for left typographic layers
        gsap.set(leftDetails, { opacity: 0, y: 40 });
        gsap.set(leftDetails[0], { opacity: 1, y: 0 });

        // Animate through each consecutive project panel
        rightItems.forEach((rightItem, i) => {
          if (i === rightItems.length - 1) return; // Skip last item tracking forward

          const nextIndex = i + 1;
          const currentLeftDetail = leftDetails[i];
          const nextLeftDetail = leftDetails[nextIndex];

          // Shift timelines by 1 full screen iteration unit to accommodate Phase 1 completion
          const sequenceOffset = i + 1;

          // Timeline slide transitions
          tl.to(
            rightItem,
            {
              yPercent: -100,
              ease: "power2.inOut",
            },
            sequenceOffset
          )
            // Cross-fade typography details on the left pinned panel
            .to(
              currentLeftDetail,
              {
                opacity: 0,
                y: -40,
                ease: "power2.inOut",
              },
              sequenceOffset
            )
            .to(
              nextLeftDetail,
              {
                opacity: 1,
                y: 0,
                ease: "power2.inOut",
              },
              sequenceOffset + 0.1 // Staggered delay for text reveal balance
            );
        });

        const handleAppLoaded = () => {
          loadTl.play();
        };
        window.addEventListener("app-loaded", handleAppLoaded);

        return () => {
          window.removeEventListener("app-loaded", handleAppLoaded);
        };
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mobile-project-card");
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
                id: `portfolio-mobile-${index}`,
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
    <section
      ref={container}
      id="portfolio"
      className="relative w-full h-auto lg:h-[100svh] bg-transparent overflow-y-auto lg:overflow-hidden selection:bg-zinc-900 selection:text-white"
    >
      {/* =========================================================
          DESKTOP CANVAS LAYOUT (>= 1024px)
          ========================================================= */}
      <div className="hidden lg:block motion-reduce:lg:hidden w-full h-full relative">
        {/* 1. THE INTRO TOP BLOCK (Premium Magazine Editorial Text) */}
        <div
          ref={introBlockRef}
          className="absolute inset-0 w-full h-full pt-32 pb-24 z-30 pointer-events-none select-none"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="w-full max-w-5xl">
              <h1 className="text-5xl sm:text-7xl md:text-[6.5rem] font-semibold tracking-tighter text-zinc-950 leading-[0.9]">
                <div className="overflow-hidden pb-2">
                  <span className="portfolio-hero-text block transform-gpu">Proof that details</span>
                </div>
                <div className="overflow-hidden pb-2">
                  <span className="portfolio-hero-text block transform-gpu">make the brand,</span>
                </div>
                <div className="overflow-hidden pb-2">
                  <span className="portfolio-hero-text block transform-gpu">not the budget.</span>
                </div>
              </h1>

              <div className="portfolio-hero-desc mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start opacity-0">
                <div className="md:col-span-8">
                  <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-800 text-pretty">
                    We leave no safe choices on the table. Every digital layout is an uncompromised execution of high-end style, cinematic precision, and functional edge.
                  </p>
                </div>
                <div className="md:col-span-4 md:pt-2">
                  <p className="text-base text-zinc-500 leading-relaxed border-l border-zinc-200 pl-6 text-pretty">
                    Explore our selected projects showcasing robust functionality merged with striking, boundary-pushing aesthetics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. THE PORTFOLIO SLIDES (Main Content Wrapper) */}
        <div 
          ref={contentWrapperRef} 
          className="w-full h-full flex flex-col md:flex-row relative z-10 bg-zinc-50"
        >
          {/* Left Side: Pinned Context & Typography Descriptions */}
          <div
            ref={leftPanelRef}
            className="w-full md:w-[45%] h-[40svh] md:h-full flex flex-col justify-between p-6 md:p-24 relative z-20 bg-transparent"
          >
            {/* Section Heading Anchor (Matches Header visual structure) */}
            <div className="pointer-events-none transform-gpu">
              <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 leading-none">
                Portfolio.
              </h2>
            </div>

            {/* Absolute stack loop swapping text layers based on active slide */}
            <div className="relative flex-1 flex flex-col justify-center max-w-sm mt-8 md:mt-0">
              {projects.map((project, index) => (
                <div
                  key={`text-${index}`}
                  className="project-left-detail absolute inset-0 flex flex-col justify-center pointer-events-none"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      0{index + 1} &mdash; 0{projects.length}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded border border-zinc-200 text-zinc-600">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-950 mb-4 text-balance">
                    {project.title}
                  </h3>
                  <span className="text-sm font-medium tracking-wide text-zinc-500 uppercase mb-4 block">
                    {project.category}
                  </span>
                  <p className="text-base text-zinc-600 leading-relaxed text-pretty">
                    {project.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Micro Layout Footer element to balance frame */}
            <div className="hidden md:block text-xs uppercase tracking-widest text-zinc-500">
              &copy; Dollyva Studio
            </div>
          </div>

          {/* Right Side: Stacked Scrollable Visual Panels */}
          <div className="w-full md:w-[55%] h-[60svh] md:h-full relative overflow-hidden z-10">
            <div className="w-full h-full relative">
              {projects.map((project, index) => (
                <div
                  key={`visual-${index}`}
                  className="project-right-item absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
                  style={{ zIndex: projects.length - index }}
                >
                  {/* Visual Container Block */}
                  <div
                    className={`w-full h-full ${project.bgClass} flex flex-col justify-between p-8 md:p-16 transition-all duration-300 relative group overflow-hidden`}
                  >
                    {/* Decorative faint overlay motif */}
                    <div className="absolute inset-0 bg-radial from-transparent to-black/10 opacity-60 pointer-events-none" />

                    {/* Corner indicator card data */}
                    <div className="w-full flex justify-end items-start relative z-10">
                      <div className={`text-6xl md:text-8xl font-black tracking-tighter ${project.textClass} opacity-10 select-none`}>
                        {project.title.split(" ")[0]}
                      </div>
                    </div>

                    {/* Centered Premium Mockup Box Mock placeholder */}
                    <div className="w-full max-w-md mx-auto aspect-video rounded-2xl border border-white/10 shadow-2xl bg-white/5 backdrop-blur-md flex items-center justify-center transform group-hover:scale-[1.02] transition-transform duration-500 ease-out relative z-10">
                      <span className={`text-xs uppercase tracking-widest font-mono font-medium ${project.textClass} opacity-40`}>
                        Case Study Mockup
                      </span>
                    </div>

                    {/* Bottom Panel Metadata Label */}
                    <div className="w-full flex justify-between items-end relative z-10">
                      <span className={`text-sm tracking-wide font-medium ${project.textClass} opacity-60`}>
                        {project.title}
                      </span>
                      <button className={`text-xs uppercase font-semibold tracking-widest pb-1 border-b ${project.textClass === 'text-white' ? 'border-white/40 hover:border-white' : 'border-zinc-950/40 hover:border-zinc-950'} transition-colors`}>
                        Explore Case
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE/TABLET SCROLL LAYOUT (< 1024px) & REDUCED MOTION FALLBACK
          ========================================================= */}
      <div className="lg:hidden motion-reduce:lg:block w-full bg-zinc-50 pt-28 pb-16 px-6 min-h-screen">
        <div className="mx-auto max-w-7xl">
          {/* Hero Intro */}
          <div className="w-full max-w-3xl mb-12">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tighter text-zinc-950 leading-[1.0] text-balance">
              Proof that details make the brand, not the budget.
            </h1>
            <div className="mt-8 flex flex-col gap-6">
              <p className="text-lg sm:text-xl font-medium leading-relaxed text-zinc-800 text-pretty">
                We leave no safe choices on the table. Every digital layout is an uncompromised execution of high-end style, cinematic precision, and functional edge.
              </p>
              <p className="text-sm text-zinc-500 leading-relaxed border-l-2 border-zinc-200 pl-4 text-pretty">
                Explore our selected projects showcasing robust functionality merged with striking, boundary-pushing aesthetics.
              </p>
            </div>
          </div>

          {/* Section Subheading */}
          <div className="border-t border-zinc-200 pt-8 mb-10">
            <h2 className="text-3xl font-semibold tracking-tighter text-zinc-900">
              Selected Projects.
            </h2>
          </div>

          {/* Projects List */}
          <div className="flex flex-col gap-8">
            {projects.map((project, index) => (
              <div
                key={`mobile-project-${index}`}
                className="mobile-project-card flex flex-col bg-white border border-zinc-200/60 rounded-[2.5rem] overflow-hidden shadow-sm"
              >
                {/* Visual Section */}
                <div className={`w-full h-64 sm:h-80 relative flex items-center justify-center p-6 ${project.bgClass}`}>
                  <div className="absolute inset-0 bg-radial from-transparent to-black/10 opacity-60 pointer-events-none" />
                  
                  {/* Floating Year Badge */}
                  <span className={`absolute top-4 right-4 text-[10px] font-mono tracking-wider px-2 py-0.5 rounded border ${project.textClass === 'text-white' ? 'border-white/20 text-white/70 bg-white/5' : 'border-zinc-900/20 text-zinc-600 bg-zinc-900/5'}`}>
                    {project.year}
                  </span>

                  {/* Centered Case Study Mockup */}
                  <div className="w-full max-w-xs sm:max-w-md aspect-video rounded-2xl border border-white/10 shadow-2xl bg-white/5 backdrop-blur-md flex items-center justify-center">
                    <span className={`text-[10px] uppercase tracking-widest font-mono font-medium ${project.textClass} opacity-40`}>
                      Case Study Mockup
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-zinc-500 font-mono">
                        0{index + 1} &mdash; 0{projects.length}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase mt-1.5 block">
                      {project.category}
                    </span>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-4 text-pretty">
                      {project.desc}
                    </p>
                  </div>
                  <button className="text-xs uppercase font-bold tracking-widest pb-1 border-b border-zinc-950/40 hover:border-zinc-950 transition-colors self-start mt-6">
                    Explore Case
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}