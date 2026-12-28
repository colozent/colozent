import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import FloatingContact from "@/components/floating-contact";

import "./globals.css";

// Self-hosted variable font (vendored, OFL-1.1): no third-party requests,
// no layout shift, and no dependency on node_modules being installed.
const sora = localFont({
  display: "swap",
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "200 800",
});

const siteTitle = "Colozent — AI Voice Agent Platform for Business Calls";
const siteDescription =
  "Colozent builds multilingual AI voice agents that answer inbound calls and run outbound campaigns for your business — reception, support, sales, appointments and reminders in 11+ languages. Pay per minute, launch in days.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.colozent.com"),
  title: {
    default: siteTitle,
    template: "%s | Colozent",
  },
  description: siteDescription,
  applicationName: "Colozent",
  authors: [{ name: "Colozent", url: "https://www.colozent.com" }],
  creator: "Colozent",
  publisher: "Colozent",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.colozent.com",
    siteName: "Colozent",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Colozent — AI voice agents for every business call",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  icons: {
    apple: "/apple-icon.png",
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  colorScheme: "light",
  initialScale: 1,
  themeColor: "#141011",
  width: "device-width",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.className} ${sora.variable}`}>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
