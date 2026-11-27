import type { Metadata } from "next";
import { PortfolioSection } from "@/components/sections/PortfolioSection";

export const metadata: Metadata = {
  title: "Our Work | Selected Digital Products & Websites",
  description:
    "Explore selected websites and digital platforms designed and engineered by Dollyva, including EyeSnap Photography and Memory SL.",
  alternates: {
    canonical: "https://dollyva.com/portfolio",
  },
  openGraph: {
    title: "Our Work | Selected Digital Products & Websites | Dollyva",
    description:
      "Explore selected websites and digital platforms designed and engineered by Dollyva, including EyeSnap Photography and Memory SL.",
    url: "https://dollyva.com/portfolio",
  },
  twitter: {
    title: "Our Work | Selected Digital Products & Websites | Dollyva",
    description:
      "Explore selected websites and digital platforms designed and engineered by Dollyva, including EyeSnap Photography and Memory SL.",
  },
};

export default function PortfolioPage() {
  return <PortfolioSection />;
}
