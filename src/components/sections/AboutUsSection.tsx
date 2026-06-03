"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const storySteps = [
  {
    number: "01",
    phase: "The Origin",
    title: "Dollyva wasn't born in a boardroom.",
    desc: "It started with seven friends who spent years playing games together. What began as a shared hobby gradually became something more.",
  },
  {
    number: "02",
    phase: "The Chemistry",
    title: "Built on trust and strategy.",
    desc: "Through countless hours of teamwork, strategy, problem-solving, and collaboration, we built a level of trust and chemistry that is difficult to find.",
  },
  {
    number: "03",
    phase: "The Spark",
    title: "A simple question changed everything.",
    desc: "“If we work this well together, why not build something meaningful together?” The answer was Dollyva.",
  },
  {
    number: "04",
    phase: "The Evolution",
    title: "From gaming squad to digital studio.",
    desc: "What started as a gaming squad evolved into a team of developers, designers, creators, and innovators united by a shared vision.",
  },
  {
    number: "05",
    phase: "The Core",
    title: "We win together. We build together.",
    desc: "Today, we bring that same teamwork, passion, and determination into every project we build, helping businesses transform ideas into impactful digital experiences. Because at the heart of Dollyva isn't just technology. It's a team that learned how to win together—and decided to build together.",
  },
];

export function AboutUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroHeadingRef = useRef<HTMLHeadingElement>(null);
  const heroTextWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Clear previous triggers if any
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id && st.vars.id.startsWith("about-")) st.kill();
      });

      // 1. Hero Text Load-in Animation
      const tlHero = gsap.timeline();
      tlHero.fromTo(
        ".about-hero-title",
        { y: "60%", opacity: 0, skewY: 1.5 },
        { y: "0%", opacity: 1, skewY: 0, duration: 1.2, ease: "power4.out", stagger: 0.15 }
      ).fromTo(
        ".about-hero-desc",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.8"
      );

      // 2. Big Typography Scroll Scale Animation
      // The hero heading scales down and fades in/out beautifully based on scroll
      if (heroHeadingRef.current) {
        gsap.fromTo(
          heroHeadingRef.current,
          { scale: 1.05, opacity: 0.95 },
          {
            scale: 0.95,
            opacity: 0.6,
            ease: "none",
            scrollTrigger: {
              trigger: heroTextWrapperRef.current,
              start: "top 25%",
              end: "bottom top",
              scrub: true,
              id: "about-hero-scale",
            },
          }
        );
      }

      // 3. Narrative Timeline Highlights
      const storyItems = gsap.utils.toArray<HTMLElement>(".story-item");
      storyItems.forEach((item) => {
        const q = gsap.utils.selector(item);
        const timelineNode = q(".timeline-node");
        const timelineLine = q(".timeline-line");
        const numberLabel = q(".number-label");
        const contentHeader = q(".content-header");
        const contentText = q(".content-text");

        const tlItem = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 65%", // Trigger as the item rolls into the lower-middle screen
            end: "bottom 35%", // Reset/fade back as it rolls off the top-middle screen
            toggleActions: "play reverse play reverse",
            id: `about-story-item-${item.id}`,
          },
        });

        tlItem.to(
          numberLabel,
          { color: "#18181b", scale: 1.1, duration: 0.4, ease: "power2.out" },
          0
        )
        .to(
          contentHeader,
          { color: "#09090b", y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          0
        )
        .to(
          contentText,
          { color: "#27272a", opacity: 1, duration: 0.5, ease: "power2.out" },
          0.1
        )
        .to(
          timelineNode,
          { scale: 1.4, backgroundColor: "#09090b", borderColor: "#09090b", duration: 0.4, ease: "power2.out" },
          0
        )
        .to(
          timelineLine,
          { scaleY: 1, backgroundColor: "#09090b", duration: 0.6, ease: "power2.out" },
          0
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about-us"
      className="w-full bg-transparent overflow-x-hidden pt-32 pb-24 selection:bg-zinc-900 selection:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* ==========================================
            1. ABOUT US EDITORIAL HERO
            ========================================== */}
        <div ref={heroTextWrapperRef} className="w-full max-w-5xl mb-24 md:mb-36">
          <div className="overflow-hidden px-4 -mx-4 mb-6">
            <div className="about-hero-title flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 font-semibold">
                Who We Are &mdash; Meet Dollyva
              </span>
            </div>
          </div>

          <div className="overflow-hidden px-4 -mx-4 pb-4">
            <h1
              ref={heroHeadingRef}
              className="about-hero-title pl-2 sm:pl-3 text-5xl sm:text-7xl md:text-[6.5rem] font-medium tracking-tighter text-zinc-950 leading-[0.9] text-balance transform-gpu"
            >
              Building Digital <br />
              Experiences That <br />
              <span className="font-serif italic font-normal text-zinc-400">Inspire Growth.</span>
            </h1>
          </div>

          <div className="about-hero-desc mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start opacity-0">
            <div className="md:col-span-8">
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-800 text-pretty">
                Dollyva is a digital solutions company focused on helping businesses transform
                ideas into impactful digital products. We combine creativity, technology,
                and innovation to deliver solutions that drive growth, improve efficiency,
                and create meaningful user experiences.
              </p>
            </div>
            <div className="md:col-span-4 md:pt-2">
              <p className="text-base text-zinc-500 leading-relaxed border-l border-zinc-200 pl-6 text-pretty">
                From websites and mobile applications to AI-powered solutions and digital branding,
                we help businesses navigate the digital world with confidence.
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================
            2. OUR STORY TIMELINE NARRATIVE
            ========================================== */}
        <div className="w-full mt-12 md:mt-24 border-t border-zinc-100 pt-16 md:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Sticky Sidebar Info */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 mb-12 lg:mb-0">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">
                The Narrative
              </h2>
              <h3 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-950">
                Our Story.
              </h3>
              <p className="mt-4 text-base text-zinc-500 leading-relaxed max-w-sm text-pretty">
                How a dedicated gaming squad evolved into a team of creators, engineers, and digital innovators.
              </p>
            </div>

            {/* Scrolling Timeline Items */}
            <div className="lg:col-span-8 flex flex-col relative pl-8 sm:pl-16">
              
              {/* Vertical Timeline Guide Line */}
              <div className="absolute left-[9px] sm:left-[25px] top-4 bottom-4 w-[2px] bg-zinc-100 z-0" />

              {storySteps.map((step, index) => (
                <div
                  key={step.number}
                  className="story-item relative mb-20 md:mb-32 last:mb-0 flex flex-col items-start z-10"
                >
                  {/* Pinned Marker Node */}
                  <div className="absolute -left-[31px] sm:-left-[47px] top-1 flex flex-col items-center">
                    <div className="timeline-node w-5 h-5 rounded-full bg-zinc-100 border-2 border-zinc-200 z-10 transition-transform duration-300 scale-100" />
                    {index < storySteps.length - 1 && (
                      <div className="timeline-line w-[2px] h-20 bg-zinc-100 origin-top transform-gpu scale-y-0" />
                    )}
                  </div>

                  {/* Header containing number and phase name */}
                  <div className="flex items-center gap-4 mb-3 sm:mb-4 select-none">
                    <span className="number-label text-base font-bold text-zinc-400 font-mono transition-colors duration-300">
                      {step.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      &mdash; {step.phase}
                    </span>
                  </div>

                  {/* Main Story Content */}
                  <h4 className="content-header text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-zinc-300 opacity-60 transition-all duration-300 mb-4 sm:mb-6 text-balance">
                    {step.title}
                  </h4>
                  <p className="content-text text-base sm:text-lg text-zinc-400 opacity-40 transition-all duration-300 leading-relaxed text-pretty max-w-2xl font-medium">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ==========================================
            3. BACK TO WORK CTA
            ========================================== */}
        <div className="w-full mt-32 md:mt-48 rounded-[2.5rem] bg-zinc-50 border border-zinc-200/50 p-8 sm:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold tracking-tight text-zinc-950">
              Ready to work with us?
            </h3>
            <p className="mt-2 text-base text-zinc-500 leading-relaxed text-pretty font-medium">
              We approach client projects with the exact same dedication, strategy, and teamwork that brought us together in the first place.
            </p>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 rounded-full bg-zinc-950 px-6 py-3.5 text-base font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
          >
            Let&apos;s Build Together
          </Link>
        </div>

      </div>
    </section>
  );
}
