import type { Metadata } from "next";
import { Cinzel, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getBusinessConfig } from "@/lib/config";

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

export async function generateMetadata(): Promise<Metadata> {
  const biz = await getBusinessConfig();
  return {
    title: `${biz.name} — Custom Engraving, Plaques, Medals & More`,
    description: `${biz.name} in ${biz.address.cityFull}. Custom trophies, plaques, medals, acrylic awards, name badges, rubber stamps, and gifts since ${biz.founded}. Contact us to order.`,
    keywords: [
      "trophies", "plaques", "medals", "awards", "engraving",
      "Bartow Florida", "acrylic awards", "name badges", "rubber stamps",
    ],
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const biz = await getBusinessConfig();
  return (
    <html lang="en" className={`h-full ${cinzel.variable} ${dmSans.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header business={biz} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
