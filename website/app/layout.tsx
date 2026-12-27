import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";

import "./globals.css";

const sora = Bricolage_Grotesque({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  description:
    "Create multilingual AI voice agents for inbound calls, outbound campaigns, and everyday business conversations.",
  icons: {
    apple: "/icon.svg",
    icon: "/icon.svg",
    shortcut: "/icon.svg",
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
