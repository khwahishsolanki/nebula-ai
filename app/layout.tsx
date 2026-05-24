import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nebula AI — Cosmic Astrology Intelligence",
  description: "Discover your cosmic blueprint with AI-powered astrology insights, birth chart analysis, and celestial guidance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="cosmic-bg min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
