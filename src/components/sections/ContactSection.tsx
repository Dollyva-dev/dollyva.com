"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { sendContactEmail } from "@/app/actions/sendEmail";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const container = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    goal: "",
    email: "",
    website: "",
  });
  const formLoadedAtRef = useRef<number>(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Setup animations only for viewports >= 1024px (desktop/tablet landscape)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Clear any previous triggers for fast refresh
        ScrollTrigger.getAll().forEach(st => {
          if (st.vars.id === "contact-main") st.kill();
        });

        if (!headerWrapperRef.current || !container.current) return;

        const header = headerWrapperRef.current;

        // Calculate the distance from its natural absolute top-left position to the center of the screen
        const xOffset = window.innerWidth / 2 - (header.offsetLeft + header.offsetWidth / 2);
        const yOffset = window.innerHeight / 2 - (header.offsetTop + header.offsetHeight / 2);

        // Calculate a dynamic scale so the text width takes up 75% of the screen width
        const targetWidth = window.innerWidth * 0.75;
        const calculatedScale = targetWidth / header.offsetWidth;
        const initialScale = Math.max(1.5, Math.min(calculatedScale, 5));

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top", 
            end: "+=200%", // Slightly increased scroll duration to fit entrance smoothly   
            scrub: 1,         
            pin: true,        
            id: "contact-main",
          },
        });

        // Part 1: Entrance (Header scales down & Form container slides up/fades in)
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

        tl.fromTo(".form-wrapper",
          {
            opacity: 0,
            y: 150,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          "<" // start at the same time
        );

        // Part 2: Form reveal masks
        tl.to(".reveal-mask", {
          scaleX: 0,
          ease: "none",
          stagger: 0.15,
          transformOrigin: "right center", 
        }, 1); // Starts after entrance phase (duration 1)

        // Buffer to ensure all animations finish before unpinning
        tl.to({}, { duration: 0.5 });
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".form-wrapper",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".form-wrapper",
              start: "top 85%",
              toggleActions: "play none none none",
              id: "contact-form-mobile",
            },
          }
        );
      });

      // Reduced motion: immediately uncover form masks without scroll pinning
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".reveal-mask", { scaleX: 0 });
        gsap.set(".form-wrapper", { opacity: 1, y: 0 });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: container }
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await sendContactEmail({
        ...formData,
        formLoadedAt: formLoadedAtRef.current,
      });
      if (res.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(res.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("An unexpected error occurred. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData({ name: "", goal: "", email: "", website: "" });
    formLoadedAtRef.current = Date.now();
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <section 
      ref={container} 
      id="contact" 
      className="relative w-full h-auto lg:h-[100svh] motion-reduce:lg:h-auto flex flex-col items-center justify-start sm:justify-center bg-transparent overflow-hidden selection:bg-zinc-900 selection:text-white pt-4 pb-12 lg:py-0 motion-reduce:lg:py-20"
    >
      {/* Section Header */}
      <div 
        ref={headerWrapperRef} 
        className="relative lg:absolute motion-reduce:lg:relative top-0 lg:top-12 motion-reduce:lg:top-0 left-0 lg:left-24 motion-reduce:lg:left-0 z-20 flex items-center justify-center lg:justify-start motion-reduce:lg:justify-center w-full lg:w-auto mb-8 lg:mb-0 motion-reduce:lg:mb-10"
      >
        <h2 className="text-5xl lg:text-7xl font-semibold tracking-tighter text-zinc-900 origin-center text-center lg:text-left px-6 lg:px-0">
          Get in touch.
        </h2>
      </div>

      <div className="form-wrapper mx-auto w-full max-w-7xl px-6 flex flex-col mt-0 lg:mt-12">
        {status === "success" ? (
          <div
            aria-live="polite"
            className="mx-auto w-full max-w-2xl flex flex-col items-center justify-center text-center py-16 bg-white border border-zinc-200 rounded-3xl shadow-[0_12px_40px_-20px_rgba(0,0,0,0.1)]"
          >
            <div className="h-16 w-16 bg-zinc-950 text-white rounded-full flex items-center justify-center mb-6 animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="text-3xl sm:text-4xl font-semibold text-zinc-900 tracking-tight">
              Thank you, {formData.name || "there"}!
            </h3>
            <p className="mt-4 text-lg text-zinc-600 font-medium max-w-md">
              Your message has been sent. We&apos;ll review your details and get in touch with you at <span className="font-semibold text-zinc-950">{formData.email}</span> shortly.
            </p>
            <div className="mt-8">
              <AnimatedButton
                onClick={handleReset}
                text="Send Another Message"
                className="h-12 bg-zinc-950 px-8 text-xs uppercase tracking-wider"
              />
            </div>
          </div>
        ) : (
          <>
            {status === "error" && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2 max-w-2xl mx-auto w-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
              {/* Invisible honeypot field to catch automated spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-950 text-center">
                
                <span className="relative inline-flex items-center overflow-hidden py-1">
                  <span className="relative z-10">Hey Dollyva, my name is</span>
                  <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
                </span>

                {/* Input 1: Name */}
                <span className="relative inline-grid items-center min-w-[180px] lg:min-w-[220px] max-w-full overflow-hidden py-1">
                  <span className="invisible col-start-1 row-start-1 whitespace-pre px-2 pb-0.5 font-serif italic text-center">
                    {formData.name || "[ your name ]"}
                  </span>
                  
                  {!formData.name && (
                    <span aria-hidden="true" className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-500 text-center z-10">
                      [ your name ]
                    </span>
                  )}
                  
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    aria-label="Your Name"
                    disabled={status === "loading"}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="col-start-1 row-start-1 w-full rounded-sm bg-transparent border-b-2 border-zinc-300 focus:border-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/25 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20 disabled:opacity-50"
                  />
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
                </span>

                <span className="relative inline-flex items-center overflow-hidden py-1">
                  <span className="relative z-10">I&apos;m planning to build</span>
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
                </span>

                {/* Input 2: Goal */}
                <span className="relative inline-grid items-center min-w-[260px] lg:min-w-[360px] max-w-full overflow-hidden py-1">
                  <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-pre px-2 pb-0.5 font-serif italic text-center">
                    {formData.goal || "[ a web app, mobile app, or platform ]"}
                  </span>
                  
                  {!formData.goal && (
                    <span aria-hidden="true" className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-500 text-center z-10">
                      [ a web app, mobile app, or platform ]
                    </span>
                  )}

                  <input
                    type="text"
                    name="goal"
                    maxLength={2000}
                    required
                    aria-label="Project Goal"
                    disabled={status === "loading"}
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="col-start-1 row-start-1 w-full rounded-sm bg-transparent border-b-2 border-zinc-300 focus:border-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/25 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20 disabled:opacity-50"
                  />
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
                </span>

                <span className="relative inline-flex items-center overflow-hidden py-1">
                  <span className="relative z-10">and I need a team to make it real. Reach me at</span>
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
                </span>

                {/* Input 3: Email */}
                <span className="relative inline-grid items-center min-w-[240px] lg:min-w-[320px] max-w-full overflow-hidden py-1">
                  <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-pre px-2 pb-0.5 font-serif italic text-center">
                    {formData.email || "[ your email address ]"}
                  </span>
                  
                  {!formData.email && (
                    <span aria-hidden="true" className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-500 text-center z-10">
                      [ your email address ]
                    </span>
                  )}

                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    maxLength={254}
                    required
                    aria-label="Your Email Address"
                    disabled={status === "loading"}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="col-start-1 row-start-1 w-full rounded-sm bg-transparent border-b-2 border-zinc-300 focus:border-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-950/25 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20 disabled:opacity-50"
                  />
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
                </span>

                <span className="relative inline-flex items-center overflow-hidden py-1">
                  <span className="relative z-10">and let&apos;s discuss how we can bring this vision to reality.</span>
                  <span aria-hidden="true" className="reveal-mask hidden lg:block motion-reduce:hidden absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
                </span>

              </div>

              <div className="mt-4 flex justify-center w-full">
                <AnimatedButton
                  type="submit"
                  disabled={status === "loading"}
                  text={status === "loading" ? "Sending..." : "Send Message"}
                  className="h-14 bg-zinc-950 px-10 text-sm uppercase tracking-wider"
                />
              </div>

            </form>
          </>
        )}
      </div>
    </section>
  );
}