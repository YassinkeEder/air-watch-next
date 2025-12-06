// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from 'next/font/local'; // ← Add this

// Import CSS - use app/globals.css for Next.js 13+ app router
import "@/app/globals.css";

// Import components
import { Toaster } from "@/components/core/ui/toaster";
import { Sonner } from "@/components/core/ui/sonner";
import Providers from "@/components/core/providers/providers";

// Configure fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Load Satoshi font locally (better than @import)
const satoshi = localFont({
  src: [
    {
      path: '../public/fonts/Satoshi-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Satoshi-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Satoshi-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/Satoshi-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-satoshi',
});

export const metadata: Metadata = {
  title: "Air Watch Next | Surveillance de la Qualité de l'Air",
  description: "Plateforme complète de surveillance et de prévisions de la qualité de l'air.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="fr" 
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${satoshi.variable}`}
    >
      <body className="font-sans">
        <Providers>
          {children}
          <Toaster />
          <Sonner position="bottom-right" />
        </Providers>
      </body>
    </html>
  );
}