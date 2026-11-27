export interface ServiceItem {
  title: string;
  shortDesc: string;
  desc: string;
  techs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Web Development",
    shortDesc:
      "We build fast, responsive, and scalable websites tailored to your business goals, ensuring a seamless experience across all devices.",
    desc: "We build ultra-fast, responsive, and secure websites utilizing the latest server components and database frameworks.",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Mobile App Development",
    shortDesc:
      "From concept to launch, we create intuitive and high-performance mobile applications that engage users and drive growth.",
    desc: "Cross-platform mobile applications engineered for native performance, rich fluid gestures, and instant response times.",
    techs: ["React Native", "iOS / Android", "App Store Deploy", "Push Notifications"],
  },
  {
    title: "UI/UX Designing",
    shortDesc:
      "We design visually appealing and user-centered digital experiences that enhance usability, improve engagement, and strengthen your brand.",
    desc: "User-centered layouts that look stunning and feel completely natural. We build comprehensive design systems for brands.",
    techs: ["Figma Design", "Interactive Prototypes", "Wireframing", "Design Systems"],
  },
  {
    title: "AI Solutions",
    shortDesc:
      "Leverage the power of artificial intelligence to automate processes, gain valuable insights, and create smarter digital products.",
    desc: "Integrate predictive mechanics, LLM chatbots, automated workflows, and custom analytics models directly into your tech stack.",
    techs: ["OpenAI API", "Vector Databases", "Workflow Automation", "RAG Integration"],
  },
  {
    title: "Digital Branding",
    shortDesc:
      "We craft distinctive visual identities, typography systems, and brand guidelines that help ambitious companies stand out.",
    desc: "High-contrast visual frameworks, typography systems, and identity guides built for high-growth tech collectives.",
    techs: ["Brand Identity", "Vector Logos", "Color Harmonization", "Marketing Collateral"],
  },
  {
    title: "Social Media Management",
    shortDesc:
      "We help businesses grow their online presence through strategic content creation, audience engagement, and data-driven social media campaigns.",
    desc: "Grow your online presence through strategic content systems, consistent visual storytelling, and data-driven social campaigns.",
    techs: ["Content Strategy", "Creative Direction", "Community Growth", "Performance Analytics"],
  },
];

