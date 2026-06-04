"use client";

import { useRef } from "react";
import Link from "next/link";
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
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless CMS"],
  },
  {
    title: "Mobile App Development",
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

  useGSAP(
    () => {
      // Clear previous triggers if any
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id && st.vars.id.startsWith("services-")) st.kill();
      });

      // 1. Initial Load-in Sequence
      const tl = gsap.timeline();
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
      .fromTo(
        ".service-card",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 },
        "-=0.6"
      );

      // 2. Scroll-triggered animation for Process steps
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
            start: "top 75%",
            id: "services-process",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="services-page"
      className="w-full bg-transparent overflow-x-hidden pt-32 pb-24 selection:bg-zinc-900 selection:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* ==========================================
            1. SERVICES HERO
            ========================================== */}
        <div className="w-full max-w-5xl mb-20 md:mb-32">
          <div className="overflow-hidden mb-4">
            <span className="services-hero-title font-serif italic text-2xl md:text-3xl text-zinc-400 block leading-[1.2]">
              Our Capabilities
            </span>
          </div>

          <div className="overflow-hidden pb-4">
            <h1 className="services-hero-title text-5xl sm:text-7xl md:text-[6.5rem] font-medium tracking-tighter text-zinc-950 leading-[0.9] text-balance transform-gpu">
              We turn complex <br />
              ideas into <br />
              <span className="font-serif italic font-normal text-zinc-400">effortless systems.</span>
            </h1>
          </div>

          <p className="services-hero-desc mt-8 max-w-2xl text-lg sm:text-xl font-medium leading-relaxed text-zinc-600 text-pretty opacity-0">
            Dollyva engineered services are structured for premium digital experiences. We design, 
            develop, and support customized digital products built for scale, speed, and visually 
            arresting aesthetics.
          </p>
        </div>

        {/* ==========================================
            2. SERVICES GRID
            ========================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group relative rounded-[2rem] border border-zinc-200/60 bg-white p-8 md:p-10 shadow-lg shadow-zinc-200/10 hover:shadow-2xl hover:shadow-zinc-200/20 hover:border-zinc-300 transition-all duration-500 flex flex-col justify-between overflow-hidden opacity-0 transform-gpu"
            >
              {/* Subtle glassmorphic highlight circle on card hover */}
              <div className="absolute -right-16 -top-16 w-36 h-36 rounded-full bg-zinc-50 group-hover:bg-zinc-100/50 group-hover:scale-150 transition-all duration-700 ease-out -z-10 pointer-events-none" />

              <div>
                {/* Number & Icon space */}
                <div className="flex items-center justify-between mb-8 select-none">
                  <span className="text-sm font-bold text-zinc-300 font-mono group-hover:text-zinc-500 transition-colors">
                    0{index + 1}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-zinc-200 group-hover:bg-zinc-900 transition-colors" />
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium text-pretty mb-8">
                  {service.desc}
                </p>
              </div>

              {/* Technologies List */}
              <div className="border-t border-zinc-100 pt-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-3 select-none">
                  Focus Areas
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {service.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-50 border border-zinc-100 text-zinc-500 font-medium group-hover:bg-zinc-100/70 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ==========================================
            3. HOW WE WORK (PROCESS)
            ========================================== */}
        <div className="process-section w-full mt-32 md:mt-48 border-t border-zinc-100 pt-16 md:pt-24">
          <div className="w-full max-w-3xl mb-16">
            <span className="font-serif italic text-xl text-zinc-400 block mb-3">
              Our Process
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-950">
              How we build.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="process-step flex flex-col items-start border-l border-zinc-200 pl-6 relative transform-gpu opacity-0"
              >
                <div className="flex items-center gap-3 mb-4 select-none">
                  <span className="text-xs font-bold text-zinc-900 font-mono">
                    {step.num}
                  </span>
                  <div className="h-[1px] w-8 bg-zinc-300" />
                </div>
                <h4 className="text-lg font-semibold text-zinc-950 mb-3">
                  {step.phase}
                </h4>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium text-pretty">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ==========================================
            4. SERVICES CTA
            ========================================== */}
        <div className="w-full mt-32 md:mt-48 rounded-[2.5rem] bg-zinc-950 text-white p-8 sm:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 block mb-2 select-none">
              Start a Project
            </span>
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Have an idea? Let&apos;s map <br />
              out the blueprint.
            </h3>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed font-medium">
              We offer free advisory consultation sessions to review project feasibility, timeline, 
              and technical recommendations.
            </p>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 rounded-full bg-white px-6 py-3.5 text-base font-bold uppercase tracking-wider text-zinc-950 transition-transform hover:scale-105 hover:bg-zinc-100"
          >
            Get In Touch
          </Link>
        </div>

      </div>
    </section>
  );
}
