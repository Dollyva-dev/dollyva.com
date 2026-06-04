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
  { id: "ui", role: "UI/UX Design", name: "Kavindu", x: -3872, y: 7856, w: 1906, h: 2489, photo: "/members/kavindu.jpg", quote: "Design is not just what it looks like and feels like. Design is how it works." },
  { id: "web", role: "Web Development", name: "Manodya", x: 3781, y: 7856, w: 2008, h: 2210, photo: "/members/manodya.jpg", quote: "Code is like humor. When you have to explain it, it's bad." },
  { id: "mobile", role: "Mobile Development", name: "Shalitha", x: -2340, y: 8074, w: 2056, h: 2794, photo: "/members/shalitha.jpg", quote: "Innovation distinguishes between a leader and a follower." },
  { id: "ai", role: "AI Engineering", name: "Charana", x: 2358, y: 8074, w: 1402, h: 2646, photo: "/members/charana.jpg", quote: "The best way to predict the future is to invent it." },
  { id: "qa", role: "QA Lead", name: "Kaveesha", x: -1399, y: 8372, w: 1373, h: 2827, photo: "/members/kaveesha.jpg", quote: "Quality isn't a final step in the process—it's a standard we uphold from the very beginning." },
  { id: "social", role: "Social Media", name: "Vibath", x: 1247, y: 8372, w: 2136, h: 2565, photo: "/members/vibath.jpg", quote: "Content is fire; social media is gasoline." },
  { id: "da", role: "Data Analysis", name: "Theekshana", x: -73, y: 8528, w: 1819, h: 2547, photo: "/members/theekshana.jpg", quote: "Without data, you're just another person with an opinion." },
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
                    className="w-full h-auto drop-shadow-2xl relative z-10"
                  />
                  
                  {/* Tooltip Popup */}
                  <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-full opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-0">
                    <div className="w-[340px] bg-white text-zinc-950 p-6 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-zinc-100 whitespace-normal transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                      
                      <div className="flex items-center gap-5 mb-5">
                        <img 
                          src={member.photo} 
                          alt={member.name} 
                          className="w-[4.5rem] h-[4.5rem] rounded-full object-cover shrink-0 shadow-inner" 
                        />
                        <div className="flex-1 self-end border-b border-zinc-400 pb-2">
                          <h4 className="text-2xl font-bold tracking-tight text-zinc-900">{member.name}</h4>
                          <p className="text-base text-zinc-600 mt-1 font-medium">{member.role}</p>
                        </div>
                      </div>
                      
                      <div className="relative mt-2">
                        <span className="text-5xl font-serif font-black text-zinc-900 absolute -top-4 -left-1">“</span>
                        <p className="text-[0.95rem] text-zinc-800 leading-snug pl-8 pt-1">
                          {member.quote}
                        </p>
                      </div>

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
