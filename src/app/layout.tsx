import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { EVENT_CONFIG, SITE_URL } from "@/config/event";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#5E1216",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${EVENT_CONFIG.honoree} — ${EVENT_CONFIG.title} | ${EVENT_CONFIG.organiser}`,
  description:
    "Join Science Divine Foundation on 13 December 2026 from 9:30 AM at Siddha Sudarshan Sakshi Dham, Ghaziabad for the Birthday Celebration of Sadguru Sakshi Shree — Morning Aarti, Cultural Performances, Live Bhajan Clubbing, Spiritual Discourses, Blessings & Prasad.",
  keywords: [
    "Sadguru Sakshi Shree",
    "Birthday Celebration 2026",
    "Science Divine Foundation",
    "Bhajan Clubbing",
    "Arjun Bhowmick",
    "Siddha Sudarshan Sakshi Dham",
    "Ghaziabad",
    "13 December 2026",
    "Shiksha Sewa Sankalp Mahotsav",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: EVENT_CONFIG.organiser,
    title: `${EVENT_CONFIG.honoree} — ${EVENT_CONFIG.title}`,
    description: `${EVENT_CONFIG.subtitle} • ${EVENT_CONFIG.dateDisplay} at ${EVENT_CONFIG.startTime} • ${EVENT_CONFIG.venueLocation}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_CONFIG.honoree} — ${EVENT_CONFIG.title}`,
    description: `${EVENT_CONFIG.subtitle} • ${EVENT_CONFIG.dateDisplay} starting at ${EVENT_CONFIG.startTime}. Reserve your presence today.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} min-h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sacred-canvas text-foreground selection:bg-[#5E1216] selection:text-[#FDF8EF]">
        {children}
      </body>
    </html>
  );
}
