import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Playfair_Display,
  JetBrains_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cleopas Wangayi | Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications. Expert in complex data visualization and SaaS products.",
  keywords: [
    "Frontend Engineer",
    "React Developer",
    "TypeScript",
    "Data Visualization",
    "SaaS",
    "Web Development",
  ],
  authors: [{ name: "Cleopas Tawanda Wangayi" }],
  creator: "Cleopas Tawanda Wangayi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Cleopas Wangayi | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications.",
    siteName: "Cleopas Wangayi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleopas Wangayi | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer specializing in React, TypeScript, and building scalable, high-performance web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1020",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${playfair.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {/* Noise overlay for artistic texture */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
