"use client";

import { LoadingScreen } from "@/components/layout/LoadingScreen";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LoadingScreen />
      {children}
    </>
  );
}
