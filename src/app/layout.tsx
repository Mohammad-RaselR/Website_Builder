import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CapabilityModal } from "@/components/CapabilityModal";
import { FloatingQuickBar } from "@/components/FloatingQuickBar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jakartaDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
});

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
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${jakartaDisplay.variable} ${ibmMono.variable} ${ibmArabic.variable}`}
    >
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

