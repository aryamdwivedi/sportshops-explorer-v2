import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "North America Sports Explorer | Bike, Ski, Golf & Racquet Shops",
  description: "Interactive explorer for bike rentals, bike shops, ski shops, golf shops, and racquet sports stores across North America.",
  openGraph: {
    title: "North America Sports Explorer",
    description: "Discover the best sports shops coast to coast",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
