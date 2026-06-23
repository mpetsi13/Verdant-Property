import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { LocaleProvider } from "@/context/LocaleContext";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Verdant Property | Find Your Next Beautiful Home",
  description:
    "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you.",
  openGraph: {
    title: "Verdant Property | Find Your Next Beautiful Home",
    description:
      "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you.",
    url: "/",
    siteName: "Verdant Property",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verdant Property | Find Your Next Beautiful Home",
    description:
      "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you.",
  },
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
        <LocaleProvider>
          <ShortlistProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
          </ShortlistProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
