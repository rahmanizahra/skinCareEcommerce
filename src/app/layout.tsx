import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Providers } from "./providers";
import { Navbar } from "@/features/layout/components/Navbar";
import { Footer } from "@/features/layout/components/Footer";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Aura — Botanical Skincare, Backed by Science", template: "%s | Aura Skincare" },
  description: "Premium botanical skincare formulated with scientifically-proven ingredients. Clean, effective, cruelty-free.",
  keywords: ["skincare", "botanical", "natural", "serum", "moisturizer", "cleanser"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-cream-50 text-sage-900">
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
