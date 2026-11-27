"use client";

import { useRef } from "react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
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
      const mm = gsap.matchMedia();

      // Clear any previous triggers for fast refresh
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id && st.vars.id.startsWith("about-")) st.kill();
      });

      // Hero Load Animation (skipped under reduced motion)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tlHero = gsap.timeline({ paused: true });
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

        const handleAppLoaded = () => {
          tlHero.play();
        };
        window.addEventListener("app-loaded", handleAppLoaded);

        return () => {
          window.removeEventListener("app-loaded", handleAppLoaded);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".about-hero-desc", ".content-header", ".content-text"], { opacity: 1, y: 0 });
      });

      // Desktop-only scroll animations (>= 1024px)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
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

        // Timeline Item Animations
        const storyItems = gsap.utils.toArray<HTMLElement>(".story-item");
        storyItems.forEach((item, index) => {
          const q = gsap.utils.selector(item);
          const timelineNode = q(".timeline-node");
          const timelineLine = q(".timeline-line");
          const numberLabel = q(".number-label");
          const contentHeader = q(".content-header");
          const contentText = q(".content-text");

          const tlItem = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 65%",
              end: "bottom 35%",
              toggleActions: "play reverse play reverse",
              id: `about-story-item-${index}`,
            },
          });

          tlItem.to(numberLabel, { scale: 1.1, duration: 0.4, ease: "power2.out" }, 0)
            .to(contentHeader, { color: "#09090b", y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
            .to(contentText, { color: "#27272a", opacity: 1, duration: 0.5, ease: "power2.out" }, 0.1)
            .to(timelineNode, { scale: 1.4, backgroundColor: "#09090b", borderColor: "#09090b", duration: 0.4, ease: "power2.out" }, 0);

          if (timelineLine.length > 0) {
            tlItem.to(timelineLine, { scaleY: 1, backgroundColor: "#09090b", duration: 0.6, ease: "power2.out" }, 0);
          }
        });
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const storyItems = gsap.utils.toArray<HTMLElement>(".story-item");
        storyItems.forEach((item, index) => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none",
                id: `about-story-item-mobile-${index}`,
              },
            }
          );
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about-us"
      className="w-full bg-transparent overflow-x-clip pt-28 pb-12 lg:pt-32 lg:pb-24 selection:bg-zinc-900 selection:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Hero Section */}
        <div ref={heroTextWrapperRef} className="w-full max-w-5xl mb-8 lg:mb-36">
          <div className="overflow-hidden px-4 -mx-4 pb-4">
            <h1
              ref={heroHeadingRef}
              className="about-hero-title pl-2 sm:pl-3 text-5xl md:text-7xl lg:text-[6.5rem] font-semibold tracking-tighter text-zinc-950 leading-[0.9] text-balance transform-gpu"
            >
              Where Vision<br />
              Meets Execution
            </h1>
          </div>

          <div className="about-hero-desc mt-6 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start opacity-0 motion-reduce:opacity-100">
            <div className="lg:col-span-8">
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-800 text-pretty">
                Dollyva is a digital solutions company focused on helping businesses transform
                ideas into impactful digital products. We combine creativity, technology,
                and innovation to deliver solutions that drive growth, improve efficiency,
                and create meaningful user experiences.
              </p>
            </div>
            <div className="lg:col-span-4 lg:pt-2">
              <p className="text-base text-zinc-600 leading-relaxed border-l border-zinc-200 pl-6 text-pretty">
                From websites and mobile applications to AI-powered solutions and digital branding,
                we help businesses navigate the digital world with confidence.
              </p>
            </div>
          </div>
        </div>

        {/* ==================== OUR STORY TIMELINE ==================== */}
        <div className="w-full mt-8 lg:mt-24 border-t border-zinc-100 pt-8 lg:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Sticky Left Sidebar */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 self-start mb-8 lg:mb-0 text-center lg:text-left flex flex-col items-center lg:items-start">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">
                THE NARRATIVE
              </p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-950">
                Our Story.
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed max-w-sm text-center lg:text-left text-pretty">
                How a dedicated gaming squad evolved into a team of creators, engineers, and digital innovators.
              </p>
            </div>

            {/* Scrollable Right Timeline */}
            <div className="lg:col-span-8 flex flex-col relative pl-8 sm:pl-16">
              
              {/* Vertical Timeline Line */}
              <div aria-hidden="true" className="absolute left-[9px] sm:left-[25px] top-4 bottom-4 w-[2px] bg-zinc-200 lg:bg-zinc-100 z-0" />

              {storySteps.map((step, index) => (
                <div
                  key={step.number}
                  className="story-item relative mb-8 lg:mb-32 last:mb-0 flex flex-col items-start z-10"
                >
                  {/* Timeline Node */}
                  <div aria-hidden="true" className="absolute -left-[31px] sm:-left-[47px] top-2.5 flex flex-col items-center">
                    <div className="timeline-node w-5 h-5 rounded-full bg-zinc-950 border-2 border-zinc-950 lg:bg-zinc-100 lg:border-zinc-300 z-10 transition-transform duration-300" />
                    {index < storySteps.length - 1 && (
                      <div className="timeline-line w-[2px] h-20 bg-zinc-100 origin-top transform-gpu scale-y-0 hidden lg:block" />
                    )}
                  </div>

                  {/* Step Header */}
                  <div className="flex items-center gap-4 mb-3 sm:mb-4 select-none">
                    <div
                      aria-hidden="true"
                      className="number-label text-3xl sm:text-4xl font-black tracking-tighter leading-none pointer-events-none select-none flex origin-left"
                    >
                      <span
                        style={{
                          WebkitTextStroke: "2px rgba(161, 161, 170, 0.3)",
                          color: "transparent",
                        }}
                      >
                        {step.number[0]}
                      </span>
                      <span
                        style={{
                          WebkitTextStroke: "2px rgba(113, 113, 122, 0.8)",
                          color: "transparent",
                        }}
                      >
                        {step.number[1]}
                      </span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      &mdash; {step.phase}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="content-header text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950 lg:text-zinc-500 opacity-100 lg:opacity-80 motion-reduce:lg:text-zinc-950 motion-reduce:lg:opacity-100 transition-all duration-300 mb-4 sm:mb-6 text-balance">
                    {step.title}
                  </h3>
                  <p className="content-text text-base sm:text-lg text-zinc-800 lg:text-zinc-600 opacity-100 lg:opacity-75 motion-reduce:lg:text-zinc-700 motion-reduce:lg:opacity-100 transition-all duration-300 leading-relaxed text-pretty max-w-2xl font-medium">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full mt-12 lg:mt-48 rounded-[2.5rem] bg-zinc-50 border border-zinc-200/50 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1] text-balance">
              Ready to work with us?
            </h3>
            <p className="mt-3 text-base text-zinc-500 leading-relaxed text-pretty font-medium">
              We approach client projects with the exact same dedication, strategy, and teamwork that brought us together in the first place.
            </p>
          </div>
          <AnimatedButton
            href="/#contact"
            text="Let's Build Together"
            className="bg-zinc-950 px-8 py-4 text-sm uppercase tracking-wider shrink-0"
          />
        </div>

      </div>
    </section>
  );
}