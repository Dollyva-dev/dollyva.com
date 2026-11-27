"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Menu, X } from "lucide-react";



function AnimatedHeaderLink({ label, href }: { label: string; href: string }) {
  const letters = label.split("");

  return (
    <Link
      href={href}
      className="group relative inline-flex overflow-hidden rounded-full px-3 py-2 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="relative flex overflow-hidden">
        {letters.map((letter, i) => (
          <span key={i} className="relative inline-block whitespace-pre">
            <span
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              style={{ transitionDelay: `${i * 0.015}s` }}
            >
              {letter}
            </span>
            <span
              className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-zinc-950"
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
  const [arrivedPathname, setArrivedPathname] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [openMenuPathname, setOpenMenuPathname] = useState<string | null>(null);
  const navTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Derive route-scoped states so pathname changes reset them without synchronous setState in useEffect
  const isLogoArrived = arrivedPathname === pathname;
  const isMenuOpen = openMenuPathname === pathname;
  const setIsMenuOpen = (open: boolean) => {
    setOpenMenuPathname(open ? pathname : null);
  };

  // Clear any pending delayed navigation timeout on unmount
  useEffect(() => {
    return () => {
      if (navTimeoutRef.current) {
        clearTimeout(navTimeoutRef.current);
      }
    };
  }, []);

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!isMobile || !isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenuPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobile, isMenuOpen]);

  // Track screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Track scroll position to determine if we've left the hero section
  useEffect(() => {
    const handleScroll = () => {
      // Shrinks when the user scrolls past 50px
      setIsScrolled(window.scrollY > 50);
    };

    const handleLogoArrived = () => {
      setArrivedPathname(pathname);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("logo-arrived", handleLogoArrived);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("logo-arrived", handleLogoArrived);
    };
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMobile && isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobile, isMenuOpen]);

  const handleMobileLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
      navTimeoutRef.current = null;
    }

    // Start closing the drawer immediately while navigation / LoadingScreen starts underneath
    setIsMenuOpen(false);

    if (href === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Navigate to #contact when clicking "Let's Talk":
  // - On desktop "/": trigger the standard LoadingScreen ("GET IN TOUCH") to cover the jump past pinned sections
  // - On mobile (other pages): close drawer immediately while LoadingScreen starts underneath
  // - On mobile "/": close drawer and smoothly scroll to #contact
  const handleLetsTalkClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    if (isMobile) {
      if (navTimeoutRef.current) {
        clearTimeout(navTimeoutRef.current);
        navTimeoutRef.current = null;
      }
      setIsMenuOpen(false);

      if (pathname === "/") {
        e.preventDefault();
        document.body.style.overflow = "";
        navTimeoutRef.current = setTimeout(() => {
          navTimeoutRef.current = null;
          const contactEl = document.getElementById("contact");
          if (!contactEl) return;
          window.history.replaceState(null, "", "/#contact");
          contactEl.scrollIntoView({ behavior: "smooth" });
        }, 180);
      } else {
        e.preventDefault();
        router.push("/#contact");
      }
      return;
    }

    setIsMenuOpen(false);
    if (pathname !== "/") return;

    e.preventDefault();
    setIsHovered(false);
    setArrivedPathname(null);
    window.history.replaceState(null, "", "/#contact");
    window.dispatchEvent(
      new CustomEvent("trigger-loading", { detail: "GET IN TOUCH" })
    );
  };

  // The header is forced collapsed until the loading logo arrives.
  // After that, it expands if we are at the top of the page OR if it's being hovered.
  const isExpanded = isLogoArrived && (!isScrolled || isHovered);

  const headerClasses = `fixed left-1/2 top-4 z-50 flex h-16 -translate-x-1/2 items-center overflow-hidden rounded-full border border-zinc-200/50 bg-white/70 shadow-xl shadow-zinc-200/20 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded ? "w-[95vw] lg:w-[700px] pl-4 pr-3" : "w-16 px-0"
    } ${isMobile && isMenuOpen ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100 delay-300 lg:delay-0"
    }`;

  return (
    <>
      <header
        onMouseEnter={() => !isMobile && setIsHovered(true)}
        onMouseLeave={() => !isMobile && setIsHovered(false)}
        onFocus={() => !isMobile && setIsHovered(true)}
        onBlur={(e) => {
          if (!isMobile && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHovered(false);
          }
        }}
        className={headerClasses}
      >
        {isMobile ? (
          // MOBILE LAYOUT
          <div className="flex h-16 items-center justify-between w-full">
            <Link
              href="/"
              aria-label={isScrolled ? "Open navigation menu" : "Dollyva Home"}
              onClick={(e) => {
                if (isScrolled) {
                  e.preventDefault();
                  setIsMenuOpen(true);
                  return;
                }
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-zinc-950"
            >
              <Image
                id="header-logo"
                src="/logo.jpg"
                alt="Dollyva"
                width={24}
                height={24}
                loading="eager"
                className="h-7 w-7 object-contain opacity-0"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              tabIndex={isExpanded && !isScrolled ? 0 : -1}
              aria-hidden={!(isExpanded && !isScrolled)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu-drawer"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-zinc-700 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 mr-2 ${
                isExpanded && !isScrolled
                  ? "opacity-100 scale-100 delay-200"
                  : "opacity-0 scale-75 pointer-events-none"
              }`}
              aria-label="Open menu"
            >
              <Menu aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        ) : (
          // DESKTOP LAYOUT (Original layout preserved)
          <>
            {/* Logo / Trigger Container */}
            <Link
              href="/"
              aria-label="Dollyva Home"
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-zinc-950"
            >
              <Image
                id="header-logo"
                src="/logo.jpg"
                alt="Dollyva"
                width={24}
                height={24}
                loading="eager"
                className="h-7 w-7 object-contain opacity-0"
              />
            </Link>

            {/* Navigation - Fades in when expanded */}
            <nav
              aria-label="Primary navigation"
              className={`flex flex-1 items-center transition-opacity duration-500 ${isExpanded ? "opacity-100 delay-200" : "opacity-0 pointer-events-none"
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
                onClick={handleLetsTalkClick}
              />
            </nav>
          </>
        )}
      </header>

      {/* MOBILE MENU OVERLAY */}
      {isMobile && (
        <div
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`fixed inset-0 z-[110] flex flex-col bg-white px-6 py-4 will-change-transform ${
            isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{
            transform: isMenuOpen ? "translateY(0%)" : "translateY(-100%)",
            visibility: isMenuOpen ? "visible" : "hidden",
            transition: isMenuOpen
              ? "transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 0ms, visibility 0ms linear 0ms"
              : "transform 500ms cubic-bezier(0.65, 0, 0.35, 1) 0ms, visibility 0ms linear 500ms",
          }}
        >
          {/* Top Row: Logo & Close Button */}
          <div className="flex h-16 items-center justify-between w-full relative z-10">
            <Link
              href="/"
              aria-label="Dollyva Home"
              onClick={(e) => handleMobileLinkClick(e, "/")}
              className="flex h-16 w-16 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <Image
                src="/logo.jpg"
                alt="Dollyva"
                width={24}
                height={24}
                className="h-7 w-7 object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="flex h-12 w-12 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 mr-2"
              aria-label="Close menu"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links in Center */}
          <nav aria-label="Mobile navigation" className="flex flex-col flex-1 items-center justify-center gap-8 -mt-16">
            {[
              { label: "Meet the Team", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Portfolio", href: "/coming-soon" },
            ].map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleMobileLinkClick(e, item.href)}
                className={`rounded-lg px-3 py-1 text-2xl font-semibold text-zinc-800 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 transform ${
                  isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
                }`}
                style={{
                  transitionProperty: "opacity, transform",
                  transitionDuration: isMenuOpen ? "420ms" : "260ms",
                  transitionTimingFunction: isMenuOpen
                    ? "cubic-bezier(0.22, 1, 0.36, 1)"
                    : "cubic-bezier(0.65, 0, 0.35, 1)",
                  transitionDelay: isMenuOpen ? `${index * 60 + 120}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            ))}

            <div
              className={`mt-4 transform ${
                isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
              }`}
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: isMenuOpen ? "420ms" : "260ms",
                transitionTimingFunction: isMenuOpen
                  ? "cubic-bezier(0.22, 1, 0.36, 1)"
                  : "cubic-bezier(0.65, 0, 0.35, 1)",
                transitionDelay: isMenuOpen ? "300ms" : "0ms",
              }}
            >
              <AnimatedButton
                text="Let's Talk"
                href="/#contact"
                className="bg-zinc-900 px-10 py-4 text-lg"
                onClick={handleLetsTalkClick}
              />
            </div>
          </nav>
        </div>
      )}
    </>
  );
}