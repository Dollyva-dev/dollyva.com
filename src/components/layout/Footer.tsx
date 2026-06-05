"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function FooterAnimatedLink({ link, index }: { link: { label: string; href: string }; index: number }) {
  const letters = link.label.split("");
  return (
    <Link 
      href={link.href} 
      className="group flex items-center gap-4 text-lg lg:text-xl 2xl:text-3xl font-medium text-zinc-900"
    >
      <span className="text-xs lg:text-sm 2xl:text-base font-mono text-zinc-300 transition-colors group-hover:text-zinc-900">
        0{index + 1}
      </span>
      <span className="relative flex h-[1.2em] items-center overflow-hidden">
        {letters.map((letter, i) => (
          <span key={i} className="relative inline-block whitespace-pre">
            <span
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-900"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
            <span
              className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-zinc-500 italic"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          </span>
        ))}
      </span>
    </Link>
  );
}

export function Footer() {
  const container = useRef(null);
  const textRef = useRef(null);

  useGSAP(
    () => {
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
          duration: 1.2,
          stagger: 0.08,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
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
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-white pt-16 2xl:pt-24 selection:bg-zinc-900 selection:text-white border-t border-zinc-100"
    >
      {/* 1. Top Section: Call to Action */}
      <div className="mx-auto flex w-full max-w-[1600px] 2xl:max-w-[1920px] flex-col items-start justify-between gap-6 px-8 sm:px-12 md:flex-row md:items-center md:px-16 lg:px-24 2xl:px-32">
        <h2 className="text-4xl font-medium tracking-tighter text-zinc-950 sm:text-5xl md:text-6xl lg:text-7xl 2xl:text-8xl">
          Let&apos;s build something <br />
          <span className="font-serif italic text-zinc-400">extraordinary.</span>
        </h2>
        <AnimatedButton
          href="/#contact"
          text="Start a Project"
          className="h-14 bg-zinc-950 px-8 text-sm lg:h-16 lg:px-10 lg:text-base 2xl:h-20 2xl:px-12 2xl:text-lg uppercase tracking-wider"
        />
      </div>

      {/* 2. Middle Section: Navigation, Centered Bare Logo, and Legal/Socials */}
      <div className="mx-auto flex w-full max-w-[1600px] 2xl:max-w-[1920px] flex-col items-center justify-between gap-8 px-8 sm:px-12 md:flex-row md:px-16 lg:px-24 2xl:px-32">
        
        {/* Left column: Uncommon Navigation Links with Rolling Hover Effect */}
        <div className="flex w-full flex-col gap-5 md:w-1/3 md:items-start 2xl:gap-8">
          <p className="text-xs lg:text-sm 2xl:text-base font-semibold uppercase tracking-widest text-zinc-400">
            Menu
          </p>
          <nav className="flex flex-col gap-3 2xl:gap-5">
            {[
              { label: "Meet the team", href: "/team" },
              { label: "Services", href: "/services" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Let's talk", href: "/contact" },
            ].map((link, i) => (
              <FooterAnimatedLink key={i} link={link} index={i} />
            ))}
          </nav>
        </div>

        {/* Center column: Enlarged, Bare Interactive Logo */}
        <div 
          onClick={scrollToTop}
          className="group flex cursor-pointer flex-col items-center gap-4 md:w-1/3"
        >
          <div className="relative flex h-36 w-36 items-center justify-center transition-transform duration-500 group-hover:scale-105 sm:h-48 sm:w-48 lg:h-56 lg:w-56 2xl:h-72 2xl:w-72">
            <Image 
              src="/logo.jpg" 
              alt="Logo" 
              fill 
              sizes="(min-width: 640px) 192px, 144px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right column: Info & Legal */}
        <div className="flex w-full flex-col gap-8 md:w-1/3 md:items-end md:text-right 2xl:gap-12">
          <div className="flex flex-col gap-3 text-left md:text-right 2xl:gap-5">
            <p className="text-xs lg:text-sm 2xl:text-base font-semibold uppercase tracking-widest text-zinc-400">
              Connect
            </p>
            <div className="flex gap-3 md:justify-end 2xl:gap-4">
              <a href="https://www.instagram.com/dollyva.team/" className="flex h-12 w-12 lg:h-14 lg:w-14 2xl:h-16 2xl:w-16 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white hover:-translate-y-1">
                <svg className="h-5 w-5 lg:h-6 lg:w-6 2xl:h-7 2xl:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.linkedin.com/company/dollyva" className="flex h-12 w-12 lg:h-14 lg:w-14 2xl:h-16 2xl:w-16 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white hover:-translate-y-1">
                <svg className="h-5 w-5 lg:h-6 lg:w-6 2xl:h-7 2xl:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61590359254322" className="flex h-12 w-12 lg:h-14 lg:w-14 2xl:h-16 2xl:w-16 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white hover:-translate-y-1">
                <svg className="h-5 w-5 lg:h-6 lg:w-6 2xl:h-7 2xl:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>
          
          <div className="mt-auto flex flex-col gap-3 text-left md:text-right 2xl:gap-5">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs lg:text-sm 2xl:text-base font-medium text-zinc-500 md:justify-end">
              <Link href="/privacy-policy" className="transition-colors hover:text-zinc-900">Privacy Policy</Link>
              <span className="text-zinc-300 hidden md:inline">•</span>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-zinc-900">Terms and Conditions</Link>
            </div>
            <p className="text-xs lg:text-sm 2xl:text-base text-zinc-400 font-medium">
              &copy; {new Date().getFullYear()} Dollyva. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Section: Grounded Massive Typography */}
      <div className="w-full overflow-hidden [perspective:1000px]" ref={textRef}>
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