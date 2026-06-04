/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const teamMembers = [
  { id: "ui", role: "UI/UX Design", name: "UI/UX", x: -3872, y: 7856, w: 1906, h: 2489 },
  { id: "web", role: "Web Development", name: "Web Dev", x: 3781, y: 7856, w: 2008, h: 2210 },
  { id: "mobile", role: "Mobile Development", name: "Mobile Dev", x: -2340, y: 8074, w: 2056, h: 2794 },
  { id: "ai", role: "AI Engineering", name: "AI Engineer", x: 2508, y: 8074, w: 1402, h: 2646 },
  { id: "qa", role: "Quality Assurance", name: "QA", x: -1399, y: 8372, w: 1373, h: 2827 },
  { id: "social", role: "Social Media", name: "Social", x: 1397, y: 8372, w: 2136, h: 2565 },
  { id: "da", role: "Data Analysis", name: "Data Analyst", x: 77, y: 8528, w: 1819, h: 2547 },
];

const MIN_LEFT = -4825;
const MIN_TOP = 6611.5;
const TOTAL_WIDTH = 9610;
const TOTAL_HEIGHT = 3190;

export function TeamPhotosSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Optional: Add some entry animation for the team members when they scroll into view
      gsap.fromTo(
        ".team-member-img",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section className="w-full relative py-24 overflow-hidden bg-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-16 text-center">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 mb-4">
          The Faces Behind Dollyva
        </h2>
        <h3 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-950">
          Meet The Team.
        </h3>
      </div>
      
      {/* Container for the composition */}
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6">
        <div 
          ref={containerRef}
          className="relative w-full"
          style={{ aspectRatio: `${TOTAL_WIDTH} / ${TOTAL_HEIGHT}` }}
        >
          {teamMembers.map((member) => {
            const leftPct = (((member.x - member.w / 2) - MIN_LEFT) / TOTAL_WIDTH) * 100;
            const topPct = (((member.y - member.h / 2) - MIN_TOP) / TOTAL_HEIGHT) * 100;
            const widthPct = (member.w / TOTAL_WIDTH) * 100;

            return (
              <div
                key={member.id}
                className="absolute group team-member-img"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                }}
              >
                <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-4">
                  <img
                    src={`/team/${member.id}.svg`}
                    alt={member.role}
                    width={member.w}
                    height={member.h}
                    className="w-full h-auto drop-shadow-2xl"
                  />
                  
                  {/* Tooltip Popup */}
                  <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
                    <div className="bg-zinc-950/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/10 whitespace-nowrap transform scale-95 group-hover:scale-100 transition-transform duration-300">
                      <p className="font-semibold text-sm">{member.name}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{member.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
