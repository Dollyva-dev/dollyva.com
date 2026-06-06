"use client";

import { useRef } from "react";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    title: "Web Development",
    desc: "We build ultra-fast, responsive, and secure websites utilizing the latest server components and database frameworks.",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Mobile Apps",
    desc: "Cross-platform mobile applications engineered for native performance, rich fluid gestures, and instant response times.",
    techs: ["React Native", "iOS / Android", "App Store Deploy", "Push Notifications"],
  },
  {
    title: "UI/UX Designing",
    desc: "User-centered layouts that look stunning and feel completely natural. We build comprehensive design systems for brands.",
    techs: ["Figma Design", "Interactive Prototypes", "Wireframing", "Design Systems"],
  },
  {
    title: "AI Solutions",
    desc: "Integrate predictive mechanics, LLM chatbots, automated workflows, and custom analytics models directly into your tech stack.",
    techs: ["OpenAI API", "Vector Databases", "Workflow Automation", "RAG Integration"],
  },
  {
    title: "Digital Branding",
    desc: "High-contrast visual frameworks, typography systems, and identity guides built for high-growth tech collectives.",
    techs: ["Brand Identity", "Vector Logos", "Color Harmonization", "Marketing Collateral"],
  },
];

const processSteps = [
  {
    num: "01",
    phase: "Discovery & Alignment",
    detail: "We audit your existing products, define objectives, map out requirements, and outline the technical framework.",
  },
  {
    num: "02",
    phase: "Interactive Design",
    detail: "We establish a high-fidelity visual layout, setting the foundation for colors, typography, transitions, and user flow.",
  },
  {
    num: "03",
    phase: "Engineered Development",
    detail: "Our team writes clean, performance-optimized, and type-safe code using Next.js, integrating all custom APIs and animations.",
  },
  {
    num: "04",
    phase: "Launch & Optimization",
    detail: "We test across multiple screen widths, optimize SEO metatags, analyze load times, and deploy to your hosting server.",
  },
];

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Clear previous triggers if any
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id && st.vars.id.startsWith("services-")) st.kill();
      });

      // 1. Initial Load-in Sequence
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        ".services-hero-title",
        { y: "100%", skewY: 3 },
        { y: "0%", skewY: 0, duration: 1.2, ease: "power4.out", stagger: 0.15 }
      )
      .fromTo(
        ".services-hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.8"
      )
      // We no longer need the service-card load animation since they are off-screen initially
      

      const mm = gsap.matchMedia();

      // Only run ScrollTrigger pinning and stagger animations on desktop (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        // Scroll-triggered animation for Process steps
        gsap.fromTo(
          ".process-step",
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".process-section",
              start: "top 50%",
              id: "services-process",
            },
          }
        );

        // Scroll-triggered animation for CTA Text
        gsap.fromTo(
          ".cta-hero-text",
          { y: "110%", skewY: 2 },
          {
            y: "0%",
            skewY: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".services-cta-section",
              start: "top 80%",
              id: "services-cta-text",
            },
          }
        );

        // 3. Horizontal Scroll for Services
        if (trackRef.current && horizontalScrollRef.current) {
          const getScrollAmount = () => {
            const items = document.querySelectorAll('.service-film-item');
            if (!items.length) return 0;
            const lastItem = items[items.length - 1] as HTMLElement;
            // Calculate the right edge of the last item relative to the track
            const currentRight = lastItem.offsetLeft + lastItem.offsetWidth;
            // Translate so the right edge of the last item is exactly at the right edge of the window, plus 40px padding
            return -(currentRight - window.innerWidth + 40);
          };

          gsap.to(trackRef.current, {
            x: getScrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: horizontalScrollRef.current,
              start: "top top",
              end: () => `+=${Math.abs(getScrollAmount())}`, // 1:1 scroll distance
              pin: true,
              scrub: 1,
              id: "services-horizontal",
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mobile-service-card");
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
                id: `services-mobile-${index}`,
              },
            }
          );
        });

        // Also animate the process steps on mobile/tablet
        const steps = gsap.utils.toArray<HTMLElement>(".process-step");
        steps.forEach((step, index) => {
          gsap.fromTo(
            step,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: step,
                start: "top 85%",
                toggleActions: "play none none none",
                id: `services-process-mobile-${index}`,
              },
            }
          );
        });
      });

      const handleAppLoaded = () => {
        tl.play();
      };
      window.addEventListener("app-loaded", handleAppLoaded);

      return () => {
        window.removeEventListener("app-loaded", handleAppLoaded);
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="services-page"
      className="w-full bg-transparent overflow-x-clip pt-28 pb-12 lg:pt-32 lg:pb-24 selection:bg-zinc-900 selection:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* ==========================================
            1. SERVICES HERO
            ========================================== */}
        <div className="w-full max-w-5xl mb-12 lg:mb-32">
          <h1 className="text-5xl sm:text-7xl md:text-[6.5rem] font-semibold tracking-tighter text-zinc-950 leading-[0.9]">
            <div className="overflow-hidden pb-2">
              <span className="services-hero-title block transform-gpu">We turn complex</span>
            </div>
            <div className="overflow-hidden pb-2">
              <span className="services-hero-title block transform-gpu">ideas into</span>
            </div>
            <div className="overflow-hidden pb-2">
              <span className="services-hero-title block transform-gpu">effortless systems.</span>
            </div>
          </h1>

          <div className="services-hero-desc mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start opacity-0">
            <div className="md:col-span-8">
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-800 text-pretty">
                Dollyva engineered services are structured for premium digital experiences. We design, 
                develop, and support customized digital products built for scale, speed, and visually 
                arresting aesthetics.
              </p>
            </div>
            <div className="md:col-span-4 md:pt-2">
              <p className="text-base text-zinc-500 leading-relaxed border-l border-zinc-200 pl-6 text-pretty">
                We merge technical precision with cutting-edge design to build resilient, scalable ecosystems that elevate modern tech collectives.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          2. SERVICES HORIZONTAL SCROLL (FILMSTRIP) - DESKTOP ONLY (>= 1024px)
          ========================================== */}
      <div 
        ref={horizontalScrollRef} 
        className="hidden lg:flex w-full h-[100svh] overflow-hidden bg-zinc-50 relative items-center border-y border-zinc-100"
      >
        <div 
          ref={trackRef} 
          className="flex h-full items-center pl-6 md:pl-24 lg:pl-32 will-change-transform w-max"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-film-item w-[85vw] md:w-[50vw] max-w-2xl shrink-0 pr-8 md:pr-12 flex flex-col justify-center h-full group"
            >
              {/* Massive Background Number */}
              <div className="text-[8rem] md:text-[12rem] font-black tracking-tighter leading-none mb-6 select-none flex">
                <span style={{ 
                  WebkitTextStroke: "3px rgba(161, 161, 170, 0.3)",
                  color: "transparent"
                }}>0</span>
                <span style={{ 
                  WebkitTextStroke: "3px rgba(113, 113, 122, 0.8)",
                  color: "transparent"
                }}>{index + 1}</span>
              </div>
              
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-950 mb-6 text-balance group-hover:translate-x-2 transition-transform duration-500">
                {service.title}
              </h3>
              
              <p className="text-lg md:text-xl text-zinc-500 leading-relaxed font-medium text-pretty mb-12 max-w-md">
                {service.desc}
              </p>

              {/* Technologies List */}
              <div className="border-t border-zinc-200 pt-6 max-w-md">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-4 select-none">
                  Core Focus
                </span>
                <ul className="grid grid-cols-2 gap-y-3 gap-x-6">
                  {service.techs.map((tech) => (
                    <li key={tech} className="flex items-start gap-3 text-sm font-medium text-zinc-800">
                      <span className="text-zinc-300 font-mono text-[10px] mt-1 select-none">+</span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ==========================================
          MOBILE/TABLET VERTICAL SCROLL LAYOUT (< 1024px)
          ========================================== */}
      <div className="lg:hidden w-full bg-zinc-50 border-y border-zinc-100 py-16 px-6">
        <div className="mx-auto max-w-3xl flex flex-col gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="mobile-service-card bg-white border border-zinc-200/60 rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between shadow-sm w-full"
            >
              <div>
                <div className="text-4xl font-black tracking-tighter mb-4 select-none flex">
                  <span style={{ 
                    WebkitTextStroke: "2px rgba(161, 161, 170, 0.3)",
                    color: "transparent"
                  }}>0</span>
                  <span style={{ 
                    WebkitTextStroke: "2px rgba(113, 113, 122, 0.8)",
                    color: "transparent"
                  }}>{index + 1}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-500 leading-relaxed font-medium mb-6">
                  {service.desc}
                </p>
              </div>

              <div className="border-t border-zinc-100 pt-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-3 select-none">
                  Core Focus
                </span>
                <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                  {service.techs.map((tech) => (
                    <li key={tech} className="flex items-start gap-2 text-xs font-semibold text-zinc-800">
                      <span className="text-zinc-300 font-mono text-[9px] mt-0.5 select-none">+</span>
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Re-open container for Process Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* ==========================================
            3. HOW WE WORK (PROCESS)
            ========================================== */}
        <div className="process-section w-full pt-16 md:pt-24">
          <div className="w-full max-w-3xl mb-12 lg:mb-24 text-center lg:text-left">
            <h2 className="text-5xl sm:text-7xl md:text-[6.5rem] font-medium tracking-tighter text-zinc-950 leading-[0.9]">
              How we build.
            </h2>
          </div>

          <div className="flex flex-col w-full">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="process-step group flex flex-col md:flex-row md:items-center justify-between py-12 md:py-16 border-t border-zinc-200 relative transform-gpu opacity-100 lg:opacity-0"
              >
                <div className="flex items-center gap-8 md:gap-16 w-full md:w-[55%] justify-center lg:justify-start">
                    <div className="text-4xl md:text-5xl font-black pointer-events-none select-none flex">
                      <span style={{ 
                        WebkitTextStroke: "2px rgba(161, 161, 170, 0.3)",
                        color: "transparent"
                      }}>{step.num[0]}</span>
                      <span style={{ 
                        WebkitTextStroke: "2px rgba(113, 113, 122, 0.8)",
                        color: "transparent"
                      }}>{step.num[1]}</span>
                    </div>
                  <h4 className="text-3xl md:text-4xl font-semibold text-zinc-950 tracking-tight group-hover:translate-x-3 transition-transform duration-500 text-center lg:text-left">
                    {step.phase}
                  </h4>
                </div>
                <div className="w-full md:w-[45%] mt-6 md:mt-0 md:pl-8 text-center lg:text-left">
                  <p className="text-base md:text-lg text-zinc-500 leading-relaxed font-medium text-pretty">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
            <div className="border-t border-zinc-200 w-full" />
          </div>
        </div>

        {/* ==========================================
            4. SERVICES CTA
            ========================================== */}
        <div className="services-cta-section w-full mt-16 md:mt-24 rounded-[2.5rem] bg-white border border-zinc-950 p-8 sm:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-3xl text-center lg:text-left">
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-zinc-950 leading-[0.9] text-balance">
              <div className="overflow-hidden pb-2">
                <span className="cta-hero-text block leading-[0.85]">
                  Have an idea? Let&apos;s map out the blueprint.
                </span>
              </div>
            </h3>
            <p className="mt-8 text-zinc-500 text-sm sm:text-base leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
              We offer free advisory consultation sessions to review project feasibility, timeline, 
              and technical recommendations.
            </p>
          </div>
          <AnimatedButton
            href="/#contact"
            text="Get In Touch"
            variant="dark"
            className="bg-zinc-950 text-white px-8 py-4 text-base uppercase tracking-widest shrink-0 self-center lg:self-auto"
          />
        </div>

      </div>
    </section>
  );
}
