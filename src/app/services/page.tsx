import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Our Services | Custom Software, App & Web Development",
  description: "Explore Dollyva's development and design services, including Web Development, Mobile Apps, UI/UX Design, AI Solutions, and Social Media Management.",
  alternates: {
    canonical: "https://dollyva.com/services",
  },
};

export default function ServicesPage() {
  return <ServicesSection />;
}
