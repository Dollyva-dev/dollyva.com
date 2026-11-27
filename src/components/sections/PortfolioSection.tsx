"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PortfolioSection() {
  const containerRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const cursorEnabledRef = useRef(false);

  const handlePreviewEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cursorEnabledRef.current || !cursorRef.current) return;
    gsap.set(cursorRef.current, { x: e.clientX, y: e.clientY });
    gsap.to(cursorRef.current, {
      scale: 1,
      autoAlpha: 1,
      duration: 0.28,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handlePreviewMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cursorEnabledRef.current) return;
    quickXRef.current?.(e.clientX);
    quickYRef.current?.(e.clientY);
  };

  const handlePreviewLeave = () => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      scale: 0.7,
      autoAlpha: 0,
      duration: 0.22,
      ease: "power2.in",
      overwrite: "auto",
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Clear any previous triggers for fast refresh
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id && st.vars.id.startsWith("portfolio-")) st.kill();
      });

      // 1. Top Editorial Hero Entrance
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loadTl = gsap.timeline({ paused: true });
        loadTl
          .fromTo(
            ".portfolio-hero-text",
            { y: "100%", skewY: 3 },
            {
              y: "0%",
              skewY: 0,
              duration: 1.2,
              ease: "power4.out",
              stagger: 0.15,
            }
          )
          .fromTo(
            ".portfolio-hero-desc",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            "-=0.8"
          );

        const handleAppLoaded = () => {
          loadTl.play();
        };
        window.addEventListener("app-loaded", handleAppLoaded);

        return () => {
          window.removeEventListener("app-loaded", handleAppLoaded);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        cursorEnabledRef.current = false;
        gsap.set(".portfolio-hero-desc", { opacity: 1, y: 0 });
      });

      // 2. Desktop Framed Stacking Showcase (>= 1024px)
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const isFinePointer = window.matchMedia("(pointer: fine)").matches;
          cursorEnabledRef.current = isFinePointer;

          if (isFinePointer && cursorRef.current) {
            gsap.set(cursorRef.current, {
              xPercent: -50,
              yPercent: -50,
              scale: 0.7,
              autoAlpha: 0,
            });
            quickXRef.current = gsap.quickTo(cursorRef.current, "x", {
              duration: 0.32,
              ease: "power3.out",
            });
            quickYRef.current = gsap.quickTo(cursorRef.current, "y", {
              duration: 0.32,
              ease: "power3.out",
            });

            const hideCursor = () => {
              if (!cursorRef.current) return;
              gsap.to(cursorRef.current, {
                scale: 0.7,
                autoAlpha: 0,
                duration: 0.2,
                ease: "power2.in",
                overwrite: "auto",
              });
            };

            ScrollTrigger.create({
              trigger: ".showcase-stack",
              start: "top bottom",
              end: "bottom top",
              onLeave: hideCursor,
              onLeaveBack: hideCursor,
              id: "portfolio-cursor-bounds",
            });
          }

          // Featured Work scrubbed hairline draw + masked kinetic word reveal
          const featuredTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".portfolio-section-bar",
              start: "top 92%",
              end: "top 42%",
              scrub: 0.8,
              id: "portfolio-section-bar",
            },
          });

          featuredTl
            .fromTo(
              ".portfolio-section-rule",
              { scaleX: 0 },
              { scaleX: 1, duration: 0.7, ease: "power2.out" },
              0
            )
            .fromTo(
              ".featured-work-word",
              { y: "115%", skewY: 3, opacity: 0 },
              {
                y: "0%",
                skewY: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.14,
                ease: "power3.out",
              },
              0.08
            )
            .fromTo(
              ".featured-work-heading",
              { x: 40, scale: 1.05 },
              { x: 0, scale: 1, duration: 1, ease: "power2.out" },
              0
            );

          const panels = gsap.utils.toArray<HTMLElement>(".showcase-panel");

          panels.forEach((panel, index) => {
            const entrance = panel.querySelector<HTMLElement>(
              ".showcase-entrance"
            );
            const inner = panel.querySelector<HTMLElement>(".showcase-inner");
            const img = panel.querySelector<HTMLElement>(".showcase-img");
            const dimmer = panel.querySelector<HTMLElement>(".showcase-dimmer");
            const dockItems = panel.querySelectorAll<HTMLElement>(
              ".showcase-dock-item"
            );

            // First card subtly scales into crisp alignment as you scroll into the deck
            if (index === 0 && entrance) {
              gsap.fromTo(
                entrance,
                { scale: 0.94, y: 32 },
                {
                  scale: 1,
                  y: 0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: panel,
                    start: "top 94%",
                    end: "top 6%",
                    scrub: true,
                    id: "portfolio-panel-expand-0",
                  },
                }
              );
            }

            // Smooth Ken Burns settle on each website screenshot as its card glides into view
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.1 },
                {
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: panel,
                    start: "top bottom",
                    end: "top 6%",
                    scrub: true,
                    id: `portfolio-img-settle-${index}`,
                  },
                }
              );
            }

            // Clean staggered editorial text entrance matching other Dollyva pages
            if (dockItems.length > 0) {
              gsap.fromTo(
                dockItems,
                { opacity: 0, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  stagger: 0.08,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: panel,
                    start: "top 55%",
                    toggleActions: "play none none reverse",
                    id: `portfolio-dock-reveal-${index}`,
                  },
                }
              );
            }

            // Stacking transition: as the NEXT card rises over this sticky card,
            // shrink this card slightly inward and fade it completely out so zero sliver
            // of the previous card shows once stacked
            const nextPanel = panels[index + 1];
            if (nextPanel && inner) {
              gsap.to(inner, {
                scale: 0.95,
                autoAlpha: 0,
                ease: "power1.in",
                scrollTrigger: {
                  trigger: nextPanel,
                  start: "top 85%",
                  end: "top 10%",
                  scrub: true,
                  id: `portfolio-recede-${index}`,
                },
              });
            }

            if (nextPanel && dimmer) {
              gsap.fromTo(
                dimmer,
                { opacity: 0 },
                {
                  opacity: 0.14,
                  ease: "none",
                  scrollTrigger: {
                    trigger: nextPanel,
                    start: "top bottom",
                    end: "top 20%",
                    scrub: true,
                    id: `portfolio-dim-${index}`,
                  },
                }
              );
            }
          });

          // Closing CTA headline scroll reveal (matches ServicesSection)
          gsap.fromTo(
            ".portfolio-cta-text",
            { y: "110%", skewY: 2 },
            {
              y: "0%",
              skewY: 0,
              duration: 1.2,
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".portfolio-cta-section",
                start: "top 82%",
                id: "portfolio-cta-text",
              },
            }
          );

          return () => {
            cursorEnabledRef.current = false;
          };
        }
      );

      // 3. Mobile & Tablet Smooth Curtain Reveals (< 1024px)
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          cursorEnabledRef.current = false;

          const mobileHeaderTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".portfolio-section-bar",
              start: "top 88%",
              toggleActions: "play none none none",
              id: "portfolio-section-bar-mobile",
            },
          });

          mobileHeaderTl
            .fromTo(
              ".portfolio-section-rule",
              { scaleX: 0 },
              { scaleX: 1, duration: 0.7, ease: "power2.out" },
              0
            )
            .fromTo(
              ".featured-work-word",
              { y: "110%", skewY: 2, opacity: 0 },
              {
                y: "0%",
                skewY: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.12,
                ease: "power4.out",
              },
              0.1
            );

          const panels = gsap.utils.toArray<HTMLElement>(".showcase-panel");

          panels.forEach((panel, index) => {
            const media = panel.querySelector<HTMLElement>(".showcase-media");
            const img = panel.querySelector<HTMLElement>(".showcase-img");
            const dock = panel.querySelector<HTMLElement>(".showcase-dock");

            const cardTl = gsap.timeline({
              scrollTrigger: {
                trigger: panel,
                start: "top 86%",
                toggleActions: "play none none none",
                id: `portfolio-mobile-${index}`,
              },
            });

            if (media) {
              cardTl.fromTo(
                media,
                { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.25 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  opacity: 1,
                  duration: 0.85,
                  ease: "power3.out",
                },
                0
              );
            }

            if (img) {
              cardTl.fromTo(
                img,
                { scale: 1.1 },
                { scale: 1, duration: 1.05, ease: "power2.out" },
                0
              );
            }

            if (dock) {
              cardTl.fromTo(
                dock,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
                0.15
              );
            }
          });
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="portfolio"
      className="relative w-full bg-transparent overflow-x-clip pt-28 pb-12 lg:pt-32 lg:pb-24 selection:bg-zinc-900 selection:text-white"
    >
      {/* Magnetic Floating Cursor Icon Button (Desktop Fine-Pointer Only) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-950 shadow-[0_14px_40px_rgba(0,0,0,0.4)] opacity-0"
      >
        <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
      </div>

      {/* =========================================================
          1. TOP HERO PART (Preserved Editorial Typography & Layout)
          ========================================================= */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="w-full max-w-5xl mb-14 lg:mb-24">
          <h1 className="text-5xl sm:text-7xl md:text-[6.5rem] font-semibold tracking-tighter text-zinc-950 leading-[0.9]">
            <span className="block overflow-hidden pb-4 md:pb-6 -mb-2 md:-mb-4">
              <span className="portfolio-hero-text block transform-gpu">
                Proof that details
              </span>
            </span>
            <span className="block overflow-hidden pb-4 md:pb-6 -mb-2 md:-mb-4">
              <span className="portfolio-hero-text block transform-gpu">
                make the brand,
              </span>
            </span>
            <span className="block overflow-hidden pb-4 md:pb-6">
              <span className="portfolio-hero-text block transform-gpu">
                not the budget.
              </span>
            </span>
          </h1>

          <div className="portfolio-hero-desc mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start opacity-0 motion-reduce:opacity-100">
            <div className="md:col-span-8">
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-800 text-pretty">
                We leave no safe choices on the table. Every digital layout is an
                uncompromised execution of high-end style, cinematic precision,
                and functional edge.
              </p>
            </div>
            <div className="md:col-span-4 md:pt-2">
              <p className="text-base text-zinc-600 leading-relaxed border-l border-zinc-200 pl-6 text-pretty">
                Explore our featured launches showcasing robust functionality
                merged with striking, boundary-pushing aesthetics.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll-Animated Featured Work Heading */}
        <div className="portfolio-section-bar relative pt-8 pb-8 lg:pt-10 lg:pb-12">
          <div
            aria-hidden="true"
            className="portfolio-section-rule absolute inset-x-0 top-0 h-px bg-zinc-200 origin-left"
          />
          <h2 className="featured-work-heading text-4xl sm:text-6xl lg:text-[5.25rem] font-medium tracking-tighter text-zinc-950 leading-[0.95] origin-left will-change-transform">
            <span className="inline-flex flex-wrap gap-x-[0.26em] overflow-hidden pb-2 -mb-2">
              <span className="featured-work-word inline-block transform-gpu">
                Featured
              </span>
              <span className="featured-work-word inline-block transform-gpu">
                Work.
              </span>
            </span>
          </h2>
        </div>
      </div>

      {/* =========================================================
          2. FRAMED FULL-SCREEN STACKING EDITORIAL SHOWCASE
             Desktop: Near full-screen sticky depth-stacking sheets with crisp outer margin
             Mobile/Tablet: Clean light architectural cards
          ========================================================= */}
      <div className="showcase-stack w-full px-4 sm:px-6 lg:px-8 xl:px-10 relative flex flex-col gap-10 lg:block motion-reduce:lg:flex motion-reduce:lg:flex-col motion-reduce:lg:gap-12">
        {PORTFOLIO_PROJECTS.map((project, index) => (
          <Fragment key={project.id}>
            <article
              className="showcase-panel relative w-full lg:sticky lg:top-6 xl:top-8 lg:h-[calc(100svh-3rem)] xl:h-[calc(100svh-4rem)] motion-reduce:lg:static motion-reduce:lg:h-auto"
              style={{ zIndex: (index + 1) * 10 }}
            >
              <div className="showcase-entrance relative w-full h-full will-change-transform origin-top">
                <div className="showcase-inner relative w-full h-full flex flex-col bg-white border border-zinc-200/80 rounded-none overflow-hidden shadow-[0_24px_70px_-28px_rgba(0,0,0,0.16)] will-change-transform origin-center">
                  {/* Soft studio shade when the next card stacks over this one */}
                  <div
                    aria-hidden="true"
                    className="showcase-dimmer pointer-events-none absolute inset-0 z-30 bg-zinc-950 opacity-0"
                  />

                  {/* TOP: Square-Edged Unobstructed Live Website Screenshot */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live website (${project.displayUrl})`}
                    onMouseEnter={handlePreviewEnter}
                    onMouseMove={handlePreviewMove}
                    onMouseLeave={handlePreviewLeave}
                    className="showcase-media group relative block w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-0 motion-reduce:lg:aspect-[1917/937] motion-reduce:lg:flex-none overflow-hidden rounded-none bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-zinc-950"
                  >
                    <div className="showcase-img relative w-full h-full will-change-transform">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 95vw, 96vw"
                        style={{ objectPosition: project.imagePosition }}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Mobile/Tablet Touch Indicator Icon */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none lg:hidden absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-zinc-950 shadow-md backdrop-blur-xs"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </a>

                  {/* BOTTOM: Clean Editorial Copy Formatted Like Services & About */}
                  <div className="showcase-dock shrink-0 bg-white border-t border-zinc-200/80 px-6 py-7 sm:px-8 sm:py-8 lg:px-10 xl:px-14 lg:py-7">
                    <div className="mx-auto w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                      {/* Left: Category, Title & Description */}
                      <div className="showcase-dock-item lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                            {project.category}
                          </p>
                          <span
                            aria-hidden="true"
                            className="text-zinc-300 text-xs select-none"
                          >
                            ·
                          </span>
                          <span className="text-xs font-mono text-zinc-500">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.08] text-balance">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed font-medium text-pretty max-w-2xl">
                          {project.desc}
                        </p>
                      </div>

                      {/* Right: Core Deliverables (+ List) & Live Action */}
                      <div className="showcase-dock-item lg:col-span-5 border-t border-zinc-100 pt-5 lg:border-t-0 lg:border-l lg:border-zinc-200/80 lg:pt-0 lg:pl-8">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 block mb-3 select-none">
                          Deliverables
                        </span>
                        <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                          {project.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-sm font-medium text-zinc-800"
                            >
                              <span
                                aria-hidden="true"
                                className="text-zinc-500 font-mono text-[10px] mt-1 select-none"
                              >
                                +
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          <AnimatedButton
                            href={project.url}
                            external
                            text="Visit Live Site"
                            className="bg-zinc-950 px-6 py-3 text-xs uppercase tracking-wider"
                          />
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-1.5 px-2 py-1 text-xs font-mono text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                          >
                            <span>{project.displayUrl}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Deliberate sticky hold spacer on desktop so each card breathes before the next rises */}
            <div
              aria-hidden="true"
              className={`hidden lg:block motion-reduce:lg:hidden pointer-events-none ${
                index < PORTFOLIO_PROJECTS.length - 1
                  ? "h-[20svh]"
                  : "h-[10svh]"
              }`}
            />
          </Fragment>
        ))}
      </div>

      {/* =========================================================
          3. UNIFIED CLOSING CTA CARD (Matches About & Services)
          ========================================================= */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="portfolio-cta-section w-full mt-16 lg:mt-24 rounded-[2.5rem] bg-zinc-50 border border-zinc-200/50 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 leading-[1.1] text-balance">
              <span className="block overflow-hidden pb-2">
                <span className="portfolio-cta-text block">
                  Want your brand featured here next?
                </span>
              </span>
            </h2>
            <p className="mt-3 text-base text-zinc-500 leading-relaxed text-pretty font-medium">
              From editorial portfolios to full-scale digital platforms, we build
              bespoke experiences engineered for speed, craft, and conversion.
            </p>
          </div>
          <AnimatedButton
            href="/#contact"
            text="Start a Project"
            className="bg-zinc-950 px-8 py-4 text-sm uppercase tracking-wider shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
