"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

function FooterAnimatedLink({ link, index }: { link: { label: string; href: string }; index: number }) {
  const letters = link.label.split("");
  return (
    <Link 
      href={link.href} 
      className="group flex items-center gap-3 rounded-md text-sm sm:text-base lg:text-lg 2xl:text-2xl font-medium text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
    >
      <span className="sr-only">{link.label}</span>
      <span aria-hidden="true" className="text-[10px] sm:text-xs lg:text-sm font-mono text-zinc-500 transition-colors group-hover:text-zinc-950">
        0{index + 1}
      </span>
      <span aria-hidden="true" className="relative flex overflow-hidden">
        {letters.map((letter, i) => (
          <span key={i} className="relative inline-block whitespace-pre">
            <span
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-900"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter}
            </span>
            <span
              className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-zinc-600 italic"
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

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer 
      className="relative w-full min-h-[100svh] flex flex-col justify-between gap-8 lg:gap-10 overflow-hidden bg-white pt-10 lg:pt-14 2xl:pt-20 selection:bg-zinc-900 selection:text-white border-t border-zinc-100"
    >
      {/* 1. Top Section: Call to Action */}
      <div className="mx-auto flex w-full max-w-[1600px] 2xl:max-w-[1920px] flex-col items-center justify-between gap-6 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-16 2xl:px-24">
        <h2 className="text-3xl font-medium tracking-tighter text-zinc-950 sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl text-center lg:text-left">
          Let&apos;s build something <br />
          <span className="font-serif italic text-zinc-500">extraordinary.</span>
        </h2>
        <AnimatedButton
          href="/#contact"
          text="Start a Project"
          className="h-12 bg-zinc-950 px-6 text-xs sm:text-sm lg:h-14 lg:px-8 lg:text-sm 2xl:h-16 2xl:px-10 2xl:text-base uppercase tracking-wider"
        />
      </div>

      {/* 2. Middle Section: Navigation, Centered Bare Logo, and Legal/Socials */}
      <div className="mx-auto flex w-full max-w-[1600px] 2xl:max-w-[1920px] flex-col items-center justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:px-16 2xl:px-24">
        
        {/* Left column: Uncommon Navigation Links with Rolling Hover Effect */}
        <div className="flex w-full flex-col gap-3 items-center lg:w-1/3 lg:items-start lg:gap-4 2xl:gap-6">
          <p className="text-[11px] lg:text-xs 2xl:text-sm font-semibold uppercase tracking-widest text-zinc-500">
            Menu
          </p>
          <nav aria-label="Footer navigation" className="flex flex-col gap-2 items-center lg:items-start lg:gap-2.5 2xl:gap-3.5">
            {[
              { label: "Meet the team", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Let's talk", href: "/#contact" },
            ].map((link, i) => (
              <FooterAnimatedLink key={i} link={link} index={i} />
            ))}
          </nav>
        </div>

        {/* Center column: Enlarged, Bare Interactive Logo */}
        <div className="flex justify-center lg:w-1/3">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group flex cursor-pointer flex-col items-center gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
          >
            <div className="relative flex h-24 w-24 items-center justify-center transition-transform duration-500 group-hover:scale-105 sm:h-32 sm:w-32 lg:h-36 lg:w-36 2xl:h-48 2xl:w-48">
              <Image 
                src="/logo.jpg" 
                alt="Dollyva" 
                fill 
                sizes="(min-width: 1536px) 192px, (min-width: 1024px) 144px, 128px"
                className="object-contain"
              />
            </div>
          </button>
        </div>

        {/* Right column: Info & Legal */}
        <div className="flex w-full flex-col gap-5 items-center lg:w-1/3 lg:items-end lg:text-right lg:gap-6 2xl:gap-8">
          <div className="flex flex-col gap-2 items-center lg:items-end text-center lg:text-right lg:gap-2.5 2xl:gap-3.5">
            <p className="text-[11px] lg:text-xs 2xl:text-sm font-semibold uppercase tracking-widest text-zinc-500">
              Connect
            </p>
            <div className="flex gap-2 justify-center lg:justify-end 2xl:gap-3">
              <a 
                href="https://www.instagram.com/dollyva.team/" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Dollyva on Instagram"
                className="group relative overflow-hidden flex h-10 w-10 lg:h-11 lg:w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full border border-zinc-200 transition-colors duration-500 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                {/* Background Wipe */}
                <div aria-hidden="true" className="absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rounded-full" />
                
                {/* Icon Container */}
                <div aria-hidden="true" className="relative z-10 h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6 overflow-hidden flex items-center justify-center">
                  <svg className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <svg className="absolute left-0 top-0 h-full w-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
              </a>

              <a 
                href="https://www.linkedin.com/company/dollyva" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Dollyva on LinkedIn"
                className="group relative overflow-hidden flex h-10 w-10 lg:h-11 lg:w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full border border-zinc-200 transition-colors duration-500 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                {/* Background Wipe */}
                <div aria-hidden="true" className="absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rounded-full" />
                
                {/* Icon Container */}
                <div aria-hidden="true" className="relative z-10 h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6 overflow-hidden flex items-center justify-center">
                  <svg className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                  <svg className="absolute left-0 top-0 h-full w-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </div>
              </a>

              <a 
                href="https://www.facebook.com/profile.php?id=61590359254322" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Like Dollyva on Facebook"
                className="group relative overflow-hidden flex h-10 w-10 lg:h-11 lg:w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full border border-zinc-200 transition-colors duration-500 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                {/* Background Wipe */}
                <div aria-hidden="true" className="absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rounded-full" />
                
                {/* Icon Container */}
                <div aria-hidden="true" className="relative z-10 h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6 overflow-hidden flex items-center justify-center">
                  <svg className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <svg className="absolute left-0 top-0 h-full w-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </div>
              </a>

              <a 
                href="https://wa.me/94740405857" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Dollyva on WhatsApp (+94 74 040 5857)"
                className="group relative overflow-hidden flex h-10 w-10 lg:h-11 lg:w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full border border-zinc-200 transition-colors duration-500 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                {/* Background Wipe */}
                <div aria-hidden="true" className="absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rounded-full" />
                
                {/* Icon Container */}
                <div aria-hidden="true" className="relative z-10 h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6 overflow-hidden flex items-center justify-center">
                  <svg className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                    <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                  </svg>
                  <svg className="absolute left-0 top-0 h-full w-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
                    <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
                  </svg>
                </div>
              </a>

              <a 
                href="mailto:info@dollyva.com" 
                aria-label="Send an email to Dollyva"
                className="group relative overflow-hidden flex h-10 w-10 lg:h-11 lg:w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-full border border-zinc-200 transition-colors duration-500 hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                {/* Background Wipe */}
                <div aria-hidden="true" className="absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rounded-full" />
                
                {/* Icon Container */}
                <div aria-hidden="true" className="relative z-10 h-4 w-4 lg:h-5 lg:w-5 2xl:h-6 2xl:w-6 overflow-hidden flex items-center justify-center">
                  <svg className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <svg className="absolute left-0 top-0 h-full w-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
              </a>
            </div>
          </div>
          
          <div className="mt-auto flex flex-col gap-2.5 items-center lg:items-end text-center lg:text-right 2xl:gap-3.5">
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs lg:text-[13px] 2xl:text-sm font-medium text-zinc-600 justify-center lg:justify-end">
              <Link href="/privacy-policy" className="rounded transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950">Privacy Policy</Link>
              <span aria-hidden="true" className="text-zinc-400 hidden lg:inline">•</span>
              <Link href="/terms-and-conditions" className="rounded transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950">Terms and Conditions</Link>
            </div>
            <p className="text-xs lg:text-[13px] 2xl:text-sm text-zinc-500 font-medium">
              &copy; {new Date().getFullYear()} Dollyva. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Section: Grounded Massive Typography */}
      <div className="w-full overflow-hidden [perspective:1000px]">
        <p
          aria-hidden="true"
          className="footer-massive-text flex w-full justify-center gap-[0.1em] px-4 pt-[0.04em] pb-3 text-[16.2vw] font-black uppercase leading-[0.78] text-zinc-950 select-none sm:px-8"
          style={{
            WebkitTextStroke: "0.028em #09090b",
            paintOrder: "stroke fill",
          }}
        >
          {"DOLLYVA".split("").map((char, index) => (
            <span
              key={index}
              className="footer-letter block origin-bottom"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}