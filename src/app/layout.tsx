import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/site/ThemeProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SpeedyLoop — Practical AI Automation & Business Process Systems",
    template: "%s | SpeedyLoop",
  },
  description:
    "SpeedyLoop researches operational bottlenecks and builds practical AI automation, bounded AI agents, and business process systems for growing teams.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SpeedyLoop",
    title: "SpeedyLoop — Practical AI Automation & Business Process Systems",
    description:
      "Practical AI automation, bounded AI agents, and business process systems built around real operational problems.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SpeedyLoop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpeedyLoop — Practical AI Automation & Business Process Systems",
    description:
      "Practical AI automation, bounded AI agents, and business process systems built around real operational problems.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
