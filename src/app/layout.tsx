import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aura — Botanical Skincare, Backed by Science",
    template: "%s | Aura Skincare",
  },
  description:
    "Premium botanical skincare formulated with scientifically-proven ingredients. Clean, effective, cruelty-free.",
  keywords: ["skincare", "botanical", "natural", "serum", "moisturizer", "cleanser"],
  openGraph: {
    type: "website",
    siteName: "Aura Skincare",
    title: "Aura — Botanical Skincare, Backed by Science",
    description:
      "Premium botanical skincare formulated with scientifically-proven ingredients.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
