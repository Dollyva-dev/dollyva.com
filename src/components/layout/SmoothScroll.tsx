"use client";

import { ReactLenis } from "lenis/react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  // We can also connect Lenis with GSAP ScrollTrigger if needed
  // But lenis/react might already do this or we can do it manually.
  // Actually, lenis/react with ScrollTrigger usually just works if we update it.
  
  // The simplest setup
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
