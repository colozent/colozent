import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

// Self-hosted variable font: no third-party requests, no layout shift.
const sora = localFont({
  display: "swap",
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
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
