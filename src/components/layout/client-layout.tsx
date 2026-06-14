"use client";

import * as React from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { LoadingScreen } from "./loading-screen";
import { CommandPalette } from "../features/command-palette";
import { PageTransition } from "./page-transition";
import { FloatingAssistant } from "../features/floating-assistant";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [showLoading, setShowLoading] = React.useState(true);

  React.useEffect(() => {
    const hasLoaded = sessionStorage.getItem("hasLoaded");
    if (hasLoaded) {
      setShowLoading(false);
    } else {
      const timer = setTimeout(() => {
        setShowLoading(false);
        sessionStorage.setItem("hasLoaded", "true");
      }, 2500); // Match LoadingScreen duration
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      {showLoading && <LoadingScreen />}
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Navbar />
        <main className="flex-1 pt-16">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </div>
      <CommandPalette />
      <FloatingAssistant />
    </>
  );
}
