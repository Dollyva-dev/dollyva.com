import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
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
  title: "DOLLYVA",
  description: "Ideas deserve better than ordinary.",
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
      <body className="min-h-full flex flex-col bg-white overflow-x-hidden" style={{ backgroundColor: '#ffffff' }}>
        <Scene3DWrapper />
        <SmoothScroll>
          <LoadingScreen />
          {/* Changed bg-zinc-50 to bg-transparent so the 3D scene is visible underneath */}
          <div id="top" className="flex min-h-full flex-col bg-transparent font-sans relative z-20 overflow-x-hidden">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
