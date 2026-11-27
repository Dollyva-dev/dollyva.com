"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const teamMembers = [
  { id: "ui", role: "WordPress | Cybersecurity", name: "Kavindu", x: -3872, y: 7856, w: 1906, h: 2489, photo: "/members/kavindu.webp", quote: "I build secure web platforms, but still can't hold a single angle in ranked", github: "https://github.com/KavinduHarendra", linkedin: "https://www.linkedin.com/in/kavindu-harendra-liyanage/" },
  { id: "web", role: "SE | Mobile App Dev", name: "Manodya", x: 3781, y: 7856, w: 2008, h: 2210, photo: "/members/manodya.webp", quote: "I can smoothly animate a website's scroll, but my actual life transitions are completely unrendered", github: "https://github.com/Man0dya", linkedin: "https://www.linkedin.com/in/manodyadissanayake/" },
  { id: "mobile", role: "Mobile App Dev | AI", name: "Shalitha", x: -2340, y: 8074, w: 2056, h: 2794, photo: "/members/shalitha.webp", quote: "I slap the bass, I slap the keyboard when my code won't compile", github: "https://github.com/Shalitha03", linkedin: "https://www.linkedin.com/in/shalitha-karunarathna-2b72a62b4" },
  { id: "ai", role: "SE | AI", name: "Charana", x: 2358, y: 8074, w: 1402, h: 2646, photo: "/members/charana.webp", quote: "I train machine learning models and still can't predict where the enemy sniper is", github: "https://github.com/Charanagit", linkedin: "https://www.linkedin.com/in/charana-munasinghe/" },
  { id: "qa", role: "QA | BA", name: "Kaveesha", x: -1399, y: 8372, w: 1373, h: 2827, photo: "/members/kaveesha.webp", quote: "I find flaws for a living and somehow miss the obvious ones in real life", github: "https://github.com/kaveesha33", linkedin: "https://www.linkedin.com/in/kaveesha-bandara/" },
  { id: "social", role: "Social Media | SE", name: "Vibath", x: 1247, y: 8372, w: 2136, h: 2565, photo: "/members/vibath.webp", quote: "I spend weeks crafting perfect designs and seconds getting bowled out in cricket", github: "https://github.com/Vibath", linkedin: "https://www.linkedin.com/in/vibath-jayasundara/" },
  { id: "da", role: "SE | UI/UX", name: "Theekshana", x: -73, y: 8528, w: 1819, h: 2547, photo: "/members/theekshana.webp", quote: "I create responsive applications, but my crush remains unresponsive", github: "https://github.com/TheekshR", linkedin: "https://www.linkedin.com/in/theekshana-rathnayake/" },
];

const MIN_LEFT = -4825;
const MIN_TOP = 6611.5;
const TOTAL_WIDTH = 9610;
const TOTAL_HEIGHT = 3190;

function TeamMemberCard({ member }: { member: (typeof teamMembers)[number] }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="mobile-team-card relative w-full aspect-[2/3] [perspective:1000px]">
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Front Side */}
        <div
          aria-hidden={isFlipped}
          className="absolute inset-0 [backface-visibility:hidden] bg-zinc-50 border border-zinc-100 rounded-[2rem] p-4 flex flex-col items-center justify-center shadow-sm"
        >
          <button
            type="button"
            onClick={() => setIsFlipped(true)}
            aria-expanded={isFlipped}
            aria-label={`View bio and social links for ${member.name}, ${member.role}`}
            className="absolute inset-0 z-10 rounded-[2rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          />
          <div className="relative w-full flex-1 flex items-center justify-center min-h-0 mb-3 pointer-events-none">
            <Image
              src={`/team/${member.id}.webp`}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="(max-width: 767px) 42vw, 28vw"
              className="object-contain drop-shadow-md transform transition-transform duration-300 hover:scale-105"
            />
          </div>
          <div className="text-center pointer-events-none">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900">{member.name}</h3>
            <p className="text-xs text-zinc-600 font-medium mt-0.5">{member.role}</p>
          </div>
        </div>

        {/* Back Side */}
        <div
          aria-hidden={!isFlipped}
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white border border-zinc-100 rounded-[2rem] p-5 flex flex-col justify-between shadow-md"
        >
          <button
            type="button"
            onClick={() => setIsFlipped(false)}
            tabIndex={isFlipped ? 0 : -1}
            aria-expanded={isFlipped}
            aria-label={`Flip back card for ${member.name}`}
            className="absolute inset-0 z-10 rounded-[2rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          />
          <div className="relative flex items-center gap-3 border-b border-zinc-100 pb-3 pointer-events-none">
            <Image
              src={member.photo}
              alt={member.name}
              width={48}
              height={48}
              sizes="48px"
              className="w-12 h-12 rounded-full object-cover shrink-0 shadow-inner"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold tracking-tight text-zinc-900 truncate">{member.name}</h3>
              <p className="text-xs text-zinc-600 font-medium truncate">{member.role}</p>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-3 min-h-0 pointer-events-none">
            <span aria-hidden="true" className="text-3xl font-serif font-black text-zinc-300 absolute -top-2 left-0 select-none">“</span>
            <p className="text-xs text-zinc-700 leading-relaxed pl-5 font-medium text-center italic">
              {member.quote}
            </p>
          </div>

          <div className="relative z-20 flex justify-center gap-4 pt-1 border-t border-zinc-100">
            {member.github && (
              <a 
                href={member.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                tabIndex={isFlipped ? 0 : -1}
                aria-label={`${member.name}'s GitHub Profile`}
                className="rounded-full text-zinc-600 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 p-1" 
                onClick={(e) => e.stopPropagation()}
              >
                <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            )}
            {member.linkedin && (
              <a 
                href={member.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                tabIndex={isFlipped ? 0 : -1}
                aria-label={`${member.name}'s LinkedIn Profile`}
                className="rounded-full text-zinc-600 hover:text-[#0A66C2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 p-1" 
                onClick={(e) => e.stopPropagation()}
              >
                <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export function TeamPhotosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopCanvasRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Only run team entry animations on desktop (>= 1024px)
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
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
              trigger: desktopCanvasRef.current,
              start: "top 75%",
            },
          }
        );
      });

      // Mobile & Tablet scroll animations (< 1024px)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mobile-team-card");
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: (index % 2) * 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
                id: `team-mobile-card-${index}`,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="w-full relative py-12 lg:py-24 overflow-hidden bg-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-8 lg:mb-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-4">
          The Faces Behind Dollyva
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-950">
          Meet The Team.
        </h2>
      </div>
      
      {/* Desktop Canvas Layout (>= 1024px) */}
      <div className="hidden lg:block w-full max-w-[1400px] mx-auto px-6">
        <div 
          ref={desktopCanvasRef}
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
                tabIndex={0}
                aria-label={`${member.name}, ${member.role}`}
                className="absolute group team-member-img hover:z-50 focus-within:z-50 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                }}
              >
                <div className="relative w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-4 group-focus-within:-translate-y-4">
                  <Image
                    src={`/team/${member.id}.webp`}
                    alt={`${member.name} — ${member.role}`}
                    width={member.w}
                    height={member.h}
                    sizes="(max-width: 1400px) 22vw, 310px"
                    className="w-full h-auto drop-shadow-2xl relative z-10"
                  />
                  
                  {/* Tooltip Popup */}
                  <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-full opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto z-50 pb-6">
                    <div className="w-[340px] bg-white text-zinc-950 p-6 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-zinc-100 whitespace-normal transform translate-y-8 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300">
                      
                      <div className="flex items-center gap-5 mb-5">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={72}
                          height={72}
                          sizes="72px"
                          className="w-[4.5rem] h-[4.5rem] rounded-full object-cover shrink-0 shadow-inner"
                        />
                        <div className="flex-1 self-end border-b border-zinc-400 pb-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold tracking-tight text-zinc-900">{member.name}</h3>
                            <div className="flex items-center gap-2.5">
                              {member.github && (
                                <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s GitHub Profile`} className="rounded-full text-zinc-600 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 p-0.5">
                                  <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                                </a>
                              )}
                              {member.linkedin && (
                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s LinkedIn Profile`} className="rounded-full text-zinc-600 hover:text-[#000000] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 p-0.5">
                                  <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                                </a>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-zinc-600 mt-1 font-medium">{member.role}</p>
                        </div>
                      </div>
                      
                      <div className="relative mt-2">
                        <span aria-hidden="true" className="text-5xl font-serif font-black text-zinc-900 absolute -top-4 -left-1">“</span>
                        <p className="text-[0.95rem] text-zinc-800 leading-snug pl-8 pt-1 mb-2">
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

      {/* Mobile/Tablet Grid Layout (< 1024px) */}
      <div className="lg:hidden w-full max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
