import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACADSHIELD X — Digital Trust Infrastructure for Education & Employment",
  description: "Institution-reviewed academic source records, signed credentials, and evidence-based public verification. Blockchain and external source checks are reported when configured.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#FAF7F2" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&family=Cinzel:wght@600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-canvas-texture min-h-screen text-[#0B251D] antialiased selection:bg-[#E5B25D] selection:text-[#0B251D]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
