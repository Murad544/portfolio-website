import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MURAD-OS 98 — Murad Bayramov | Front End Engineer",
  description:
    "Interactive Neo-Win98 / Minimalist Retro OS personal portfolio of Murad Bayramov — Front End & Full Stack Engineer.",
  metadataBase: new URL("https://murad-dev.com"),
  openGraph: {
    title: "MURAD-OS 98 — Murad Bayramov | Front End Engineer",
    description:
      "Interactive Neo-Win98 personal portfolio featuring a draggable window manager, MS-DOS prompt, and Web Audio lo-fi synth.",
    url: "https://murad-dev.com",
    siteName: "MURAD-OS 98",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MURAD-OS 98 — Murad Bayramov Interactive Retro OS Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MURAD-OS 98 — Murad Bayramov | Front End Engineer",
    description:
      "Interactive Neo-Win98 personal portfolio featuring a draggable window manager, MS-DOS prompt, and Web Audio lo-fi synth.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="h-full w-full overflow-hidden"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
