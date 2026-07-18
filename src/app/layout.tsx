import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Abhi Photography | Premium Cinematic Portfolio",
    template: "%s | Abhi Photography",
  },
  description:
    "Flagship wedding, pre-wedding, engagement, haldi, kids, and model photography by Abhi Photography. Capturing your timeless memories with editorial excellence.",
  keywords: [
    "Abhi Photography",
    "Wedding Photography",
    "Pre-Wedding Shoot",
    "Haldi Ceremony Photography",
    "Engagement Shoots",
    "Kids Photography",
    "Model Shoots Portfolio",
    "Premium Photographer",
  ],
  authors: [{ name: "Astra AI Solutions" }],
  openGraph: {
    title: "Abhi Photography | Premium Cinematic Portfolio",
    description:
      "Capturing wedding, engagement, haldi, kids, and model photography with visual elegance and premium editorial style.",
    url: "https://abhiphotography.co.in",
    siteName: "Abhi Photography",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="bg-bg-primary text-text-primary antialiased min-h-screen flex flex-col selection:bg-accent-gold/30 selection:text-text-primary">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
