import { Suspense } from "react";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContactDock from "@/components/layout/FloatingContactDock";
import Providers from "@/store/providers";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "wandernestvills | Luxury Weekend Villas & Resorts",
    template: "%s | wandernestvills",
  },
  description:
    "Handpicked luxury villas & resorts, just a short drive from Mumbai and Pune.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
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