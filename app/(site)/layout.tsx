import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-[#1c1c1c] transition-colors duration-300 dark:bg-[#1c1c1c] dark:text-white">
        <IntroLoader />

        <Suspense fallback={null}>
          <Navbar />
        </Suspense>

        <main>
          <Suspense fallback={<div className="min-h-screen" />}>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </Suspense>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}