"use client";

import dynamic from "next/dynamic";
import React, { useSyncExternalStore } from "react";

const Scene3D = dynamic(
  () => import("./Scene3D").then((m) => m.Scene3D),
  { ssr: false }
);

function StaticMobileBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none w-full h-full bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/mobile.webp')",
        backgroundSize: "140% auto",
      }}
    />
  );
}

class Scene3DErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Scene3D WebGL fallback activated:", error);
  }

  render() {
    if (this.state.hasError) {
      return <StaticMobileBackdrop />;
    }
    return this.props.children;
  }
}

const LARGE_SCREEN_QUERY = "(min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMediaQuery(query: string, callback: () => void) {
  const mediaQuery = window.matchMedia(query);
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  }
  mediaQuery.addListener(callback);
  return () => mediaQuery.removeListener(callback);
}

function subscribeLargeScreen(callback: () => void) {
  return subscribeMediaQuery(LARGE_SCREEN_QUERY, callback);
}

function getLargeScreenSnapshot(): boolean {
  return window.matchMedia(LARGE_SCREEN_QUERY).matches;
}

function getLargeScreenServerSnapshot(): null {
  return null;
}

function subscribeReducedMotion(callback: () => void) {
  return subscribeMediaQuery(REDUCED_MOTION_QUERY, callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function Scene3DWrapper() {
  const isLargeScreen = useSyncExternalStore(
    subscribeLargeScreen,
    getLargeScreenSnapshot,
    getLargeScreenServerSnapshot
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Avoid rendering during SSR/initial hydration
  if (isLargeScreen === null) {
    return null;
  }

  // Render static background image on mobile/tablet (< 1024px) or when user prefers reduced motion
  if (!isLargeScreen || prefersReducedMotion) {
    return <StaticMobileBackdrop />;
  }

  return (
    <Scene3DErrorBoundary>
      <Scene3D />
    </Scene3DErrorBoundary>
  );
}
