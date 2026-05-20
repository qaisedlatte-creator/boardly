import type { Metadata, Viewport } from "next";
import { Geist, Fraunces } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  // variable weight — axes require this
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Boardly — The AI study buddy for CBSE students",
  description:
    "Practice every previous year question, get instant doubt-solving in English or Manglish, and prep smarter — not harder. Built for Class 8 to 12.",
  keywords: [
    "CBSE",
    "study app",
    "AI tutor",
    "previous year questions",
    "Class 10 boards",
    "India edtech",
    "Manglish",
  ],
  openGraph: {
    title: "Boardly — The AI study buddy for CBSE students",
    description:
      "Practice every PYQ. Doubt-solve in Manglish. Join the waitlist.",
    siteName: "Boardly",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
