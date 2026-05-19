import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Suspense } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/header";
import { Nav } from "@/components/nav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Portfolio Optimization — Opportunistic Credit",
  description:
    "Portfolio Optimization command center for the opportunistic credit group.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="min-h-screen">
        <TooltipProvider delayDuration={150}>
          <Suspense fallback={null}>
            <Header />
            <Nav />
          </Suspense>
          <main className="mx-auto max-w-[1440px] px-3 sm:px-6 py-4 sm:py-6">
            <Suspense fallback={null}>{children}</Suspense>
          </main>
        </TooltipProvider>
      </body>
    </html>
  );
}
