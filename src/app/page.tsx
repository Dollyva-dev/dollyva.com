import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { WhyDollyvaSection } from "@/components/sections/WhyDollyvaSection";

export const metadata: Metadata = {
  title: "Dollyva | Creative Digital Studio & Web Development Agency",
  description: "Dollyva creates premium, high-performance web applications, mobile apps, and custom digital platforms. We transform ideas into extraordinary digital realities.",
  alternates: {
    canonical: "https://dollyva.com",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhatWeDoSection />
      <WhyDollyvaSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
