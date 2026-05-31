import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhatWeDoSection />
      <AboutSection />
      <FeaturesSection />
      <ContactSection />
    </>
  );
}
