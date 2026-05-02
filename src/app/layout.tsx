import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuoteCart from "@/components/quote/QuoteCart";
import { QuoteProvider } from "@/contexts/QuoteContext";

export const metadata: Metadata = {
  title: "Bartow Awards & Trophies — Custom Engraving, Plaques, Medals & More",
  description:
    "Bartow Awards & Trophies in Bartow, Florida. Custom trophies, plaques, medals, acrylic awards, name badges, rubber stamps, and gifts since 1985. Contact us to order.",
  keywords: [
    "trophies", "plaques", "medals", "awards", "engraving",
    "Bartow Florida", "acrylic awards", "name badges", "rubber stamps",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <QuoteProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteCart />
        </QuoteProvider>
      </body>
    </html>
  );
}
