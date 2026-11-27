"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Scene3D = dynamic(
  () => import("./Scene3D").then((m) => m.Scene3D),
  { ssr: false }
);

export function Scene3DWrapper() {
  const [isLargeScreen, setIsLargeScreen] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    setIsLargeScreen(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setIsLargeScreen(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
    } else {
      mediaQuery.addListener(handler);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, []);

  // Avoid rendering during SSR/initial hydration
  if (isLargeScreen === null) {
    return null;
  }

  // Render static background image on screen widths < 1024px (mobile/tablet)
  if (!isLargeScreen) {
    return (
      <div 
        className="fixed inset-0 z-10 pointer-events-none w-full h-full bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/mobile.webp')",
          backgroundSize: "140% auto"
        }}
      />
    );
  }

  return <Scene3D />;
}
