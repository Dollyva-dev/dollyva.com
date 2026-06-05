"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatedButton } from "@/components/ui/AnimatedButton";



function AnimatedHeaderLink({ label, href }: { label: string; href: string }) {
  const letters = label.split("");

  return (
    <Link
      href={href}
      className="group relative inline-flex overflow-hidden rounded-full px-3 py-2 text-base font-medium text-zinc-600 transition-colors hover:bg-zinc-100"
    >
      <span className="relative flex overflow-hidden">
        {letters.map((letter, i) => (
          <span key={i} className="relative inline-block whitespace-pre">
            <span
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter}
            </span>
            <span
              className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-zinc-900"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter}
            </span>
          </span>
        ))}
      </span>
    </Link>
  );
}

// ==========================================
// 2. Main Header Component
// ==========================================
export function Header() {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLogoArrived, setIsLogoArrived] = useState(false);
  const pathname = usePathname();

  // Reset logo arrival state on page navigation
  useEffect(() => {
    setIsLogoArrived(false);
  }, [pathname]);

  // Track scroll position to determine if we've left the hero section
  useEffect(() => {
    const handleScroll = () => {
      // Shrinks when the user scrolls past 50px
      setIsScrolled(window.scrollY > 50);
    };

    const handleLogoArrived = () => {
      setIsLogoArrived(true);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("logo-arrived", handleLogoArrived);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("logo-arrived", handleLogoArrived);
    };
  }, []);

  // The header is forced collapsed until the loading logo arrives.
  // After that, it expands if we are at the top of the page OR if it's being hovered.
  const isExpanded = isLogoArrived && (!isScrolled || isHovered);

  return (
    <header
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed left-1/2 top-4 z-50 flex h-16 -translate-x-1/2 items-center overflow-hidden rounded-full border border-zinc-200/50 bg-white/70 shadow-xl shadow-zinc-200/20 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExpanded ? "w-[95vw] sm:w-[700px] pl-4 pr-3" : "w-16 px-0"
      }`}
    >
      {/* Logo / Trigger Container */}
      <Link
        href="/"
        onClick={(e) => {
          if (window.location.pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110"
      >
        <Image
          id="header-logo"
          src="/logo.jpg"
          alt="Logo"
          width={24}
          height={24}
          priority
          className="h-7 w-7 object-contain opacity-0"
        />
      </Link>

      {/* Navigation - Fades in when expanded */}
      <nav
        className={`flex flex-1 items-center transition-opacity duration-500 ${
          isExpanded ? "opacity-100 delay-200" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-1 items-center justify-center gap-1 sm:gap-2">
          {[
            { label: "Meet the Team", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Portfolio", href: "/coming-soon" },
          ].map((item) => (
            <AnimatedHeaderLink key={item.label} label={item.label} href={item.href} />
          ))}
        </div>

        {/* Integrated Animated Button */}
        <AnimatedButton
          text="Let's Talk"
          href="/#contact"
          className="bg-zinc-900 px-5 py-2.5"
          onClick={(e) => {
            if (pathname === "/") {
              // Trigger animation manually since template won't remount
              window.dispatchEvent(
                new CustomEvent("trigger-loading", { detail: "GET IN TOUCH" })
              );
              setIsLogoArrived(false);
            }
          }}
        />
      </nav>
    </header>
  );
}