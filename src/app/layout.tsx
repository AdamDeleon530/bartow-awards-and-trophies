import type { Metadata } from "next";
import { Cinzel, DM_Sans } from "next/font/google";
import { business } from "@/config/business";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${business.name} — Custom Engraving, Plaques, Medals & More`,
  description: `${business.name} in ${business.address.cityFull}. Custom trophies, plaques, medals, acrylic awards, name badges, rubber stamps, and gifts since ${business.founded}. Contact us to order.`,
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
    <html lang="en" className={`h-full ${cinzel.variable} ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
