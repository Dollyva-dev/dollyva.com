"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const container = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    goal: "",
    email: "",
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Setup animations only for viewports >= 1024px (desktop/tablet landscape)
      mm.add("(min-width: 1024px)", () => {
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
      mm.add("(max-width: 1023px)", () => {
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

      return () => {
        mm.revert();
      };
    },
    { scope: container }
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert(`Thanks ${formData.name}! We will get back to you.`);
  };

  return (
    <section 
      ref={container} 
      id="contact" 
      className="relative w-full h-auto lg:h-[100svh] flex flex-col items-center justify-start sm:justify-center bg-transparent overflow-hidden selection:bg-zinc-900 selection:text-white pt-4 pb-12 lg:py-0"
    >
      {/* Section Header */}
      <div 
        ref={headerWrapperRef} 
        className="relative lg:absolute top-0 lg:top-12 left-0 lg:left-24 z-20 flex items-center justify-center lg:justify-start w-full lg:w-auto mb-8 lg:mb-0"
      >
        <h2 className="text-5xl lg:text-7xl font-semibold tracking-tighter text-zinc-900 origin-center text-center lg:text-left px-6 lg:px-0">
          Get in touch.
        </h2>
      </div>

      <div className="form-wrapper mx-auto w-full max-w-7xl px-6 flex flex-col mt-0 lg:mt-12">
        
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
          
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
                <span className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-400 text-center z-10">
                  [ your name ]
                </span>
              )}
              
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="col-start-1 row-start-1 w-full bg-transparent border-b-2 border-zinc-200 focus:border-zinc-950 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20"
              />
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
            </span>

            <span className="relative inline-flex items-center overflow-hidden py-1">
              <span className="relative z-10">I'm planning to build</span>
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
            </span>

            {/* Input 2: Goal */}
            <span className="relative inline-grid items-center min-w-[260px] lg:min-w-[360px] max-w-full overflow-hidden py-1">
              <span className="invisible col-start-1 row-start-1 whitespace-pre px-2 pb-0.5 font-serif italic text-center">
                {formData.goal || "[ challenges expectations ]"}
              </span>
              
              {!formData.goal && (
                <span className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-400 text-center z-10">
                  [ challenges expectations ]
                </span>
              )}

              <input
                type="text"
                required
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                className="col-start-1 row-start-1 w-full bg-transparent border-b-2 border-zinc-200 focus:border-zinc-950 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20"
              />
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
            </span>

            <span className="relative inline-flex items-center overflow-hidden py-1">
              <span className="relative z-10">and I need a team to make it real. Reach me at</span>
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
            </span>

            {/* Input 3: Email */}
            <span className="relative inline-grid items-center min-w-[240px] lg:min-w-[320px] max-w-full overflow-hidden py-1">
              <span className="invisible col-start-1 row-start-1 whitespace-pre px-2 pb-0.5 font-serif italic text-center">
                {formData.email || "[ your email address ]"}
              </span>
              
              {!formData.email && (
                <span className="col-start-1 row-start-1 pointer-events-none pb-0.5 font-serif italic text-zinc-400 text-center z-10">
                  [ your email address ]
                </span>
              )}

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="col-start-1 row-start-1 w-full bg-transparent border-b-2 border-zinc-200 focus:border-zinc-950 outline-none pb-0.5 font-serif italic text-zinc-900 caret-zinc-950 transition-colors text-center relative z-20"
              />
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-200 pointer-events-none z-30" />
            </span>

            <span className="relative inline-flex items-center overflow-hidden py-1">
              <span className="relative z-10">and let's discuss how we can bring this vision to reality.</span>
              <span className="reveal-mask hidden lg:block absolute inset-0 bg-zinc-950 pointer-events-none z-30" />
            </span>

          </div>

          <div className="mt-4 flex justify-center w-full">
            <AnimatedButton
              type="submit"
              text="Send Message"
              className="h-14 bg-zinc-950 px-10 text-sm uppercase tracking-wider"
            />
          </div>

        </form>
      </div>
    </section>
  );
}