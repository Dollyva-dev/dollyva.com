"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useLenis } from "lenis/react";

let isFirstLoad = true;

export function LoadingScreen() {
  const container = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textWrapperRef = useRef<HTMLDivElement>(null);
  const textFillRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const [isDone, setIsDone] = useState(false);
  const [customText, setCustomText] = useState<string | null>(() => {
    if (typeof window !== "undefined" && !isFirstLoad && window.location.hash === "#contact") {
      return "GET IN TOUCH";
    }
    return null;
  });
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // Capture whether this is the initial site load
  const isInitialAnimation = useRef(isFirstLoad);

  useEffect(() => {
    // Force scroll to top on mount
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }

      if (isFirstLoad) {
        isFirstLoad = false;
        // Strip the hash on hard reload so we don't jump to sections
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo(0, 0);
      } else if (!window.location.hash) {
        // On client-side navigation, scroll to top if no hash
        window.scrollTo(0, 0);
      }
    }

    const handleTrigger = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setCustomText(customEvent.detail);
      }
      isInitialAnimation.current = false;
      setIsDone(false);
      setRunId((id) => id + 1);
    };

    window.addEventListener('trigger-loading', handleTrigger);
    return () => window.removeEventListener('trigger-loading', handleTrigger);
  }, []);

  useEffect(() => {
    const scrollToHashTarget = (keepLocked = false) => {
      if (!window.location.hash) return;
      const el = document.querySelector(window.location.hash);
      if (!el) return;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "";
      const pinSpacer = el.parentElement?.classList.contains("pin-spacer")
        ? el.parentElement
        : null;
      const targetTop = pinSpacer
        ? pinSpacer.getBoundingClientRect().top +
          window.scrollY +
          Math.max(0, pinSpacer.offsetHeight - window.innerHeight)
        : el.getBoundingClientRect().top + window.scrollY;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetTop, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: targetTop, behavior: "auto" });
      }
      if (keepLocked) {
        document.body.style.overflow = prevOverflow;
      }
    };

    // Respect OS reduced-motion preference: skip splash delay immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rafId = requestAnimationFrame(() => {
        document.body.style.overflow = "";
        scrollToHashTarget(false);
        const headerLogo = document.getElementById("header-logo");
        if (headerLogo) {
          gsap.set(headerLogo, { opacity: 1 });
        }
        window.dispatchEvent(new CustomEvent("app-loaded"));
        window.dispatchEvent(new CustomEvent("logo-arrived"));
        setIsDone(true);
      });
      return () => cancelAnimationFrame(rafId);
    }

    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Hide the header logo instantly if it exists (for page transitions)
    const headerLogo = document.getElementById("header-logo");
    if (headerLogo) {
      gsap.set(headerLogo, { opacity: 0 });
    }

    const isMobileTablet = window.innerWidth < 1024;
    const initialLogoSize = isMobileTablet ? "70px" : "120px";
    const targetScale = isMobileTablet ? 2.0 : 2.5;

    // Reset overlay & text wrapper cleanly in case of re-trigger
    gsap.set(container.current, { clearProps: "backgroundColor" });
    gsap.set(textWrapperRef.current, { opacity: 1 });

    // Set initial position using GSAP to avoid conflict with CSS
    gsap.set(logoRef.current, { 
      xPercent: -50, 
      yPercent: -50, 
      top: "50%", 
      left: "50%",
      width: initialLogoSize,
      height: initialLogoSize,
      scale: 1,
      opacity: 1
    });

    // Fallback: Force complete loading after 6 seconds to ensure the site is never stuck
    const fallbackTimeout = setTimeout(() => {
      console.warn("Loading screen stuck, executing fallback timeout");
      document.body.style.overflow = "";

      scrollToHashTarget(false);

      const headerLogo = document.getElementById("header-logo");
      if (headerLogo) {
        gsap.to(headerLogo, { opacity: 1, duration: 0.3 });
      }

      window.dispatchEvent(new CustomEvent("app-loaded"));
      window.dispatchEvent(new CustomEvent("logo-arrived"));
      setIsDone(true);
    }, 6000);

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(fallbackTimeout);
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

    // Jump to any hash target (e.g. #contact) while the loading screen is still fully opaque
    // so ScrollTrigger scrub animations finish revealing cleanly before the curtain fades out
    tl.add(() => scrollToHashTarget(true), 0.35);

    // 1. Make it bigger and bigger
    tl.to(logoRef.current, {
      scale: targetScale,
      duration: 1.5,
      ease: "power2.inOut",
    }, 0);

    if (isInitialAnimation.current) {
      // 2. Fill the letters (acts as loading bar, keeping user waiting)
      // Overlap slightly with the logo animation and use a faster start ease to remove perceived delay
      tl.fromTo(textFillRef.current, 
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power1.out" },
        "-=0.3"
      );

      // 3. Rest (pause briefly after filling)
      tl.to({}, { duration: 0.5 });
    } else {
      // For page transitions, fill letters concurrently with logo expanding to save time
      tl.fromTo(textFillRef.current, 
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power1.out" },
        "<" // Start at the exact same time as the logo expansion
      );

      // Brief rest
      tl.to({}, { duration: 0.2 });
    }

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

    return () => {
      clearTimeout(fallbackTimeout);
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [runId]);

  const getLoadingText = (path: string) => {
    if (customText) return customText;
    if (path.startsWith('/services')) return 'SERVICES';
    if (path.startsWith('/portfolio')) return 'PORTFOLIO';
    if (path.startsWith('/about')) return 'MEET THE TEAM';
    return 'DOLLYVA';
  };

  if (isDone) return null;

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-zinc-50 pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={logoRef}
        src="/logo.jpg"
        alt="Logo Loading"
        className="fixed object-contain z-[101] w-[70px] h-[70px] lg:w-[120px] lg:h-[120px]"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) scale(1)",
        }}
      />

      {/* Text Loading Bar */}
      <div
        ref={textWrapperRef}
        className="fixed left-1/2 -translate-x-1/2 z-[101] top-[calc(50%+110px)] lg:top-[calc(50%+180px)]"
      >
        <div
          ref={textFillRef}
          className="text-xl sm:text-2xl lg:text-5xl font-black tracking-[0.4em] text-zinc-900 whitespace-nowrap"
          style={{ clipPath: "inset(0% 100% 0% 0%)" }}
        >
          {getLoadingText(pathname)}
        </div>
      </div>
    </div>
  );
}
