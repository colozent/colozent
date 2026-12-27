import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

// Self-hosted variable font (vendored, OFL-1.1): no third-party requests,
// no layout shift, and no dependency on node_modules being installed.
const sora = localFont({
  display: "swap",
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "200 800",
});

export const metadata: Metadata = {
  description:
    "Create multilingual AI voice agents for inbound calls, outbound campaigns, and everyday business conversations.",
  icons: {
    apple: "/apple-icon.png",
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
  title: "Colozent | AI Voice Agents for Business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sora.className} ${sora.variable}`}>{children}</body>
    </html>
  );
}
