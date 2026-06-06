import type { Metadata } from "next";
import { AboutUsSection } from "@/components/sections/AboutUsSection";
import { TeamPhotosSection } from "@/components/sections/TeamPhotosSection";

export const metadata: Metadata = {
  title: "About Us | The Team & Vision Behind Dollyva",
  description: "Meet the developers, designers, and creators at Dollyva. Learn about our philosophy of building digital experiences that challenge expectations.",
  alternates: {
    canonical: "https://dollyva.com/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutUsSection />
      <TeamPhotosSection />
    </>
  );
}
