import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CapabilityModal } from "@/components/CapabilityModal";
import { FloatingQuickBar } from "@/components/FloatingQuickBar";

export const metadata: Metadata = {
  title: "AL NASR General Contracting — Civil, E&I, Manpower & Equipment | Saudi Arabia",
  description:
    "AL NASR Contracting Est. for General & Contracting Ltd. — Jeddah Street (Road 274), Al Dana District, Al Jubail 35514, Saudi Arabia. Delivering TUV/Aramco manpower, heavy equipment rental, industrial material supply, civil engineering, PEB fabrication, E&I, and turnkey industrial support with 8+ years zero fatalities.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CapabilityModal />
          <FloatingQuickBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
