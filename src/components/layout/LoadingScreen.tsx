"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function LoadingScreen() {
  const container = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textWrapperRef = useRef<HTMLDivElement>(null);
  const textFillRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Set initial position using GSAP to avoid conflict with CSS
    gsap.set(logoRef.current, { 
      xPercent: -50, 
      yPercent: -50, 
      top: "50%", 
      left: "50%",
      width: "120px",
      height: "120px",
      scale: 1
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
        document.body.style.overflow = "";
        
        // Show the actual header logo
        const headerLogo = document.getElementById("header-logo");
        if (headerLogo) {
          gsap.to(headerLogo, { opacity: 1, duration: 0.3 });
        }
        
        // Dispatch event to tell Header to expand now that logo has arrived
        window.dispatchEvent(new CustomEvent("logo-arrived"));
      },
    });

    // 1. Make it bigger and bigger
    tl.to(logoRef.current, {
      scale: 2.5,
      duration: 1.5,
      ease: "power2.inOut",
    });

    // 2. Fill the letters (acts as loading bar, keeping user waiting)
    // Overlap slightly with the logo animation and use a faster start ease to remove perceived delay
    tl.fromTo(textFillRef.current, 
      { clipPath: "inset(0% 100% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power1.out" },
      "-=0.3"
    );

    // 3. Rest (pause briefly after filling)
    tl.to({}, { duration: 0.5 });

    // 5. Fade out text before moving logo
    tl.to(textWrapperRef.current, {
      opacity: 0,
      duration: 0.3,
    });

    // 6. Animate to the header
    // Use a small timeout to ensure layout is ready to measure
    tl.add(() => {
      // Dispatch app-loaded so HeroSection animates WHILE logo is moving
      window.dispatchEvent(new CustomEvent("app-loaded"));

      const headerLogo = document.getElementById("header-logo");
      if (headerLogo) {
        const targetRect = headerLogo.getBoundingClientRect();
        
        // Animate the background fading out
        gsap.to(container.current, {
          backgroundColor: "rgba(250, 250, 250, 0)", // zinc-50 is #fafafa
          duration: 1,
          ease: "power3.inOut",
        });

        // Animate the logo to the exact position and size of the header logo
        gsap.to(logoRef.current, {
          top: targetRect.top + targetRect.height / 2,
          left: targetRect.left + targetRect.width / 2,
          width: targetRect.width,
          height: targetRect.height,
          scale: 1,
          duration: 1,
          ease: "power3.inOut",
        });
      }
    }, "+=0.1");

    // Hold the timeline for the duration of the movement animation
    tl.to({}, { duration: 1.1 });

    // Fallback: Force complete loading after 6 seconds to ensure the site is never stuck
    const fallbackTimeout = setTimeout(() => {
      setIsDone((done) => {
        if (!done) {
          console.warn("Loading screen stuck, executing fallback timeout");
          document.body.style.overflow = "";
          
          const headerLogo = document.getElementById("header-logo");
          if (headerLogo) {
            gsap.to(headerLogo, { opacity: 1, duration: 0.3 });
          }
          
          window.dispatchEvent(new CustomEvent("app-loaded"));
          window.dispatchEvent(new CustomEvent("logo-arrived"));
          return true;
        }
        return done;
      });
    }, 6000);

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={container}
      className="fixed inset-0 z-[100] bg-zinc-50 pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={logoRef}
        src="/logo.jpg"
        alt="Logo Loading"
        className="fixed object-contain z-[101]"
        style={{
          top: "50%",
          left: "50%",
          width: "120px",
          height: "120px",
          transform: "translate(-50%, -50%) scale(1)",
        }}
      />

      {/* Text Loading Bar */}
      <div
        ref={textWrapperRef}
        className="fixed left-1/2 -translate-x-1/2 z-[101]"
        style={{ top: "calc(50% + 180px)" }}
      >
        <div
          ref={textFillRef}
          className="text-4xl sm:text-5xl font-black tracking-[0.4em] text-zinc-900 whitespace-nowrap"
          style={{ clipPath: "inset(0% 100% 0% 0%)" }}
        >
          DOLLYVA
        </div>
      </div>
    </div>
  );
}
