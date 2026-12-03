import { Suspense } from "react";
import { Caladea, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactDock from "@/components/layout/FloatingContactDock";
import Providers from "@/store/providers";
import "./globals.css";

const caladea = Caladea({
  subsets: ["latin"],
  variable: "--font-caladea",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "wandernestvills | Luxury Weekend Villas & Resorts",
    template: "%s | wandernestvills",
  },
  description:
    "Handpicked luxury villas & resorts, just a short drive from Mumbai and Pune.",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${caladea.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream font-sans text-charcoal">
        <Providers>
          <Suspense fallback={<div className="h-20 border-b border-sand bg-cream" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <FloatingContactDock />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}