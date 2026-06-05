import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { WhyDollyvaSection } from "@/components/sections/WhyDollyvaSection";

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
