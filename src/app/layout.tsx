import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { ApplePointer } from "@/components/site/ApplePointer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KodexCanvas — Web Design, Web Development & SEO Studio",
    template: "%s | KodexCanvas",
  },
  description:
    "KodexCanvas designs, builds, redesigns, and optimizes websites and web applications—from custom Next.js/React builds to tailored WordPress websites and SEO foundations.",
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
    siteName: "KodexCanvas",
    title: "KodexCanvas — Web Design, Web Development & SEO Studio",
    description:
      "Thoughtful design. Reliable development. Custom Next.js/React apps, WordPress websites, redesigns, and SEO.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KodexCanvas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KodexCanvas — Web Design, Web Development & SEO Studio",
    description:
      "Thoughtful design. Reliable development. Custom Next.js/React apps, WordPress websites, redesigns, and SEO.",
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
        <ThemeProvider>
          <ApplePointer />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
