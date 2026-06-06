import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Scene3DWrapper } from "@/components/layout/Scene3DWrapper";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dollyva.com"),
  title: {
    default: "Dollyva | Creative Digital Studio",
    template: "%s | Dollyva",
  },
  description: "Ideas deserve better than ordinary. Dollyva designs and builds premium, high-performance web applications, mobile apps, and custom digital platforms.",
  keywords: [
    "Dollyva",
    "web development",
    "mobile app development",
    "UI/UX design",
    "AI solutions",
    "digital studio",
    "creative agency",
    "software development"
  ],
  authors: [{ name: "Dollyva" }],
  creator: "Dollyva",
  publisher: "Dollyva",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dollyva.com",
    siteName: "Dollyva",
    title: "Dollyva | Creative Digital Studio",
    description: "Ideas deserve better than ordinary. Dollyva designs and builds premium, high-performance web applications, mobile apps, and custom digital platforms.",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Dollyva Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dollyva | Creative Digital Studio",
    description: "Ideas deserve better than ordinary. Dollyva designs and builds premium, high-performance web applications, mobile apps, and custom digital platforms.",
    images: ["/logo.jpg"],
  },
  alternates: {
    canonical: "https://dollyva.com",
  },
};

import { SmoothScroll } from "@/components/layout/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ backgroundColor: '#ffffff' }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Dollyva",
              "image": "https://dollyva.com/logo.jpg",
              "url": "https://dollyva.com",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "LK",
                "addressLocality": "Colombo"
              },
              "sameAs": [
                "https://www.linkedin.com/company/dollyva"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white overflow-x-clip" style={{ backgroundColor: '#ffffff' }}>
        <Scene3DWrapper />
        <SmoothScroll>
          {/* Changed bg-zinc-50 to bg-transparent so the 3D scene is visible underneath */}
          <div id="top" className="flex min-h-full flex-col bg-transparent font-sans relative z-20 overflow-x-clip">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
