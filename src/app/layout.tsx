import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";

import { SITE_URL } from "@/lib/env";
import "./globals.css";

// Anton is the closest free match to the heavy condensed face in the client's
// mockup. next/font self-hosts both at build time, so no external requests.
const display = Anton({
  variable: "--font-hq-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Inter({
  variable: "--font-hq-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HikeQuest Tours and Safaris | Hiking, Camping and Safaris in Kenya",
    template: "%s | HikeQuest Tours and Safaris",
  },
  description:
    "HikeQuest Tours and Safaris runs guided hikes, camping trips, cycling tours, wildlife safaris, team building days and road trips across Kenya. One safari at a time.",
  keywords: [
    "hiking Kenya", "Narok hiking group", "Ngong Hills hike", "Mount Longonot",
    "Maasai Mara safari", "Kenya camping", "Hell's Gate cycling", "team building Kenya",
  ],
  openGraph: {
    type: "website",
    siteName: "HikeQuest Tours and Safaris",
    title: "HikeQuest Tours and Safaris | Explore Kenya like never before",
    description:
      "Guided hikes, camping, cycling, safaris, road trips and team building across Kenya.",
    images: ["/og-image.jpg"],
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "HikeQuest Tours and Safaris",
    description: "Explore Kenya like never before. One safari at a time.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#052808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">{children}</body>
    </html>
  );
}
