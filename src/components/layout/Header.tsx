"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position to determine if we've left the hero section
  useEffect(() => {
    const handleScroll = () => {
      // Shrinks when the user scrolls past 50px
      setIsScrolled(window.scrollY > 50); 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The header is expanded if we are at the top of the page OR if it's being hovered
  const isExpanded = !isScrolled || isHovered;

  return (
    <header
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed left-1/2 top-6 z-50 flex h-14 -translate-x-1/2 items-center overflow-hidden rounded-full border border-zinc-200/50 bg-white/70 shadow-xl shadow-zinc-200/20 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExpanded ? "w-[95vw] sm:w-[650px] px-2" : "w-14 px-0"
      }`}
    >
      {/* Logo / Trigger Container */}
      <Link
        href="/#top"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110"
      >
        <Image
          src="/logo.jpg"
          alt="Logo"
          width={24}
          height={24}
          priority
          className="h-6 w-6 object-contain"
        />
      </Link>

      {/* Navigation - Fades in when expanded */}
      <nav
        className={`flex w-full items-center justify-between pr-2 transition-opacity duration-500 ${
          isExpanded ? "opacity-100 delay-200" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-1 pl-4 sm:gap-2">
          {["About", "Features", "Services", "Portfolio"].map((item) => (
            <Link
              key={item}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900"
              href={`/${item.toLowerCase()}`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/#contact"
          className="whitespace-nowrap rounded-full bg-zinc-900 px-5 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
        >
          Let's Talk
        </Link>
      </nav>
    </header>
  );
}