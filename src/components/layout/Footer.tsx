"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const container = useRef(null);

  useGSAP(
    () => {
      // Changed from scrub to a timed playback with a "back.out" ease 
      // so the letters spring into place with a slight overshoot.
      gsap.fromTo(
        ".footer-letter",
        { 
          rotationX: -90, 
          y: "50%", 
          opacity: 0 
        },
        {
          rotationX: 0,
          y: "0%",
          opacity: 1,
          duration: 1.2,           // Takes 1.2 seconds to complete
          stagger: 0.08,           // Creates a sweeping wave effect left-to-right
          ease: "back.out(1.2)",   // Gives the letters a tactile, premium "snap"
          scrollTrigger: {
            trigger: container.current,
            start: "top 60%",      // Fires exactly when the footer is 40% visible
            toggleActions: "play none none reverse", // Reverses if they scroll back up
          },
        }
      );
    },
    { scope: container }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer 
      ref={container} 
      className="relative w-full h-[100svh] flex flex-col justify-between overflow-hidden bg-white pt-16 selection:bg-zinc-900 selection:text-white border-t border-zinc-100"
    >
      {/* 1. Top Section: Call to Action */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center lg:px-8">
        <h2 className="text-4xl font-medium tracking-tighter text-zinc-950 sm:text-5xl md:text-6xl">
          Let&apos;s build something <br />
          <span className="font-serif italic text-zinc-400">extraordinary.</span>
        </h2>
        <Link
          href="/#contact"
          className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-zinc-950 px-8 text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
        >
          <span className="relative z-10">Start a Project</span>
          <div className="absolute inset-0 h-full w-full scale-x-0 origin-left bg-zinc-800 transition-transform duration-300 ease-out group-hover:scale-x-100" />
        </Link>
      </div>

      {/* 2. Middle Section: Navigation, Centered Logo, and Legal/Copyright */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row lg:px-8">
        
        {/* Left column: Social Links */}
        <div className="flex w-full flex-col items-center gap-2 md:w-1/3 md:items-start">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Socials
          </p>
          <div className="flex gap-5 text-sm font-medium text-zinc-900">
            <a href="https://www.instagram.com/dollyva.team/" className="transition-colors hover:text-zinc-500">Instagram</a>
            <a href="https://www.linkedin.com/company/dollyva" className="transition-colors hover:text-zinc-500">LinkedIn</a>
            <a href="https://www.facebook.com/profile.php?id=61590359254322" className="transition-colors hover:text-zinc-500">Facebook</a>
          </div>
        </div>

        {/* Center column: Interactive Logo */}
        <div 
          onClick={scrollToTop}
          className="group flex cursor-pointer flex-col items-center gap-3 md:w-1/3"
        >
          <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-zinc-50 p-2 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-zinc-900/10 sm:h-28 sm:w-28">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
              <Image 
                src="/logo.jpg" 
                alt="Logo" 
                fill 
                sizes="(min-width: 640px) 112px, 96px"
                className="object-contain p-2"
                priority
              />
            </div>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-900 transition-colors group-hover:text-zinc-500">
            Back to Top
          </span>
        </div>

        {/* Right column: Privacy, Terms, and Rights Statement */}
        <div className="flex w-full flex-col items-center gap-2 md:w-1/3 md:items-end text-center md:text-right">
          <div className="flex gap-4 text-xs font-medium text-zinc-500">
            <Link href="/privacy" className="transition-colors hover:text-zinc-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-zinc-900">
              Terms of Service
            </Link>
          </div>
          <p className="text-sm text-zinc-500 font-medium">
            &copy; {new Date().getFullYear()} Dollyva. All rights reserved.
          </p>
        </div>
      </div>

      {/* 3. Bottom Section: Grounded Massive Typography */}
      <div className="w-full overflow-hidden [perspective:1000px]">
        <h1 className="footer-massive-text flex w-full justify-between px-4 pb-2 text-[18vw] font-black uppercase leading-[0.75] tracking-tighter text-zinc-950 sm:px-8">
          {"DOLLYVA".split("").map((char, index) => (
            <span
              key={index}
              className="footer-letter block origin-bottom will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char}
            </span>
          ))}
        </h1>
      </div>
    </footer>
  );
}