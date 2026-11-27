export interface PortfolioProject {
  id: "eyesnap" | "memorysl";
  title: string;
  category: string;
  year: string;
  url: string;
  displayUrl: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition: string;
  desc: string;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "eyesnap",
    title: "EyeSnap Photography",
    category: "Cinematic Wedding Photography · Web Experience",
    year: "2026",
    url: "https://www.eyesnapphotography.com/",
    displayUrl: "eyesnapphotography.com",
    image: "/portfolio/eyesnap.webp",
    imageWidth: 1917,
    imageHeight: 937,
    imageAlt:
      "EyeSnap Photography website hero featuring Timeless Moments editorial typography over cinematic ocean photography",
    imagePosition: "46% center",
    desc: "A refined, gallery-first website crafted for Sri Lanka's cinematic wedding photography studio—designed to frame unscripted love stories with editorial typography, effortless browsing, and direct booking.",
    deliverables: [
      "Editorial Web Design",
      "Story Gallery Architecture",
      "Mobile-First Performance",
      "Direct Booking Flow",
    ],
  },
  {
    id: "memorysl",
    title: "Memory SL",
    category: "Live Band & Entertainment · Brand Platform",
    year: "2026",
    url: "https://www.memorysl.com/",
    displayUrl: "memorysl.com",
    image: "/portfolio/memorysl.webp",
    imageWidth: 1902,
    imageHeight: 937,
    imageAlt:
      "Memory SL website hero featuring bold monochrome stage photography and Curators of Live Entertainment typography",
    imagePosition: "10% center",
    desc: "A high-energy, dark-stage digital platform for Sri Lanka's premier live band and entertainment collective—showcasing luxury galas, venue residencies, pro soundgear rentals, and MemoryLoss Episodes.",
    deliverables: [
      "High-Contrast Stage UI",
      "Event & Gala Showcase",
      "Soundgear Rental Hub",
      "Media & Reels Integration",
    ],
  },
];
