"use client";

import Link from "next/link";
import React from "react";

interface AnimatedButtonProps {
  text: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  variant?: "dark" | "light"; // dark = dark bg, light = light bg
  disabled?: boolean;
  external?: boolean;
}

export function AnimatedButton({ 
  text, 
  href, 
  onClick, 
  className = "", 
  type = "button",
  variant = "dark",
  disabled = false,
  external = false
}: AnimatedButtonProps) {
  const letters = text.split("");
  
  const isDark = variant === "dark";
  const wipeClass = isDark ? "bg-white" : "bg-zinc-950";
  const defaultTextClass = isDark ? "text-white" : "text-zinc-950";
  const hoverTextClass = isDark ? "text-zinc-900" : "text-white";

  const content = (
    <>
      <span className="sr-only">{text}</span>

      {/* Background Wipe: Scales up from the bottom */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 h-full w-full origin-bottom scale-y-0 ${wipeClass} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100`}
      ></div>

      {/* Text Container */}
      <span aria-hidden="true" className="relative z-10 flex overflow-hidden">
        {letters.map((letter, i) => (
          <span key={i} className="relative inline-block">
            {/* Original text - Pushed out the top */}
            <span
              className={`inline-block ${defaultTextClass} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full`}
              style={{ transitionDelay: `${i * 0.02}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>

            {/* Hover text - Pulled up from the bottom */}
            <span
              className={`absolute left-0 top-0 inline-block translate-y-full ${hoverTextClass} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0`}
              style={{ transitionDelay: `${i * 0.02}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          </span>
        ))}
      </span>
    </>
  );

  const baseClasses = `group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold transition-all border border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
    disabled ? "opacity-50 pointer-events-none cursor-not-allowed" : "cursor-pointer hover:border-zinc-950 focus-visible:border-zinc-950"
  } ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={baseClasses}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  );
}
