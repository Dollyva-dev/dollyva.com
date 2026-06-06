import type { Metadata } from "next";
import { PortfolioSection } from "@/components/sections/PortfolioSection";

export const metadata: Metadata = {
  title: "Our Work | Premium Digital Products Portfolio",
  description: "View the portfolio of premium websites, mobile applications, and custom digital platforms designed and developed by Dollyva.",
  alternates: {
    canonical: "https://dollyva.com/portfolio",
  },
};

export default function PortfolioPage() {
  return <PortfolioSection />;
}
