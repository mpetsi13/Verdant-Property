import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { LanguageProvider } from "@/context/LanguageContext";
import { ShortlistProvider } from "@/context/ShortlistContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Verdant Property | Find Your Next Beautiful Home",
  description:
    "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <LanguageProvider>
          <ShortlistProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
          </ShortlistProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
