import { Metadata } from "next";
import Link from "next/link";
import ContactCTA from "@/components/layout/ContactCTA";
import GalleryGrid from "./GalleryGrid";
import { galleryImages } from "@/data/gallery";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `Gallery | ${business.name}`,
  description: `Browse our gallery of custom trophies, plaques, awards, and figurines made at ${business.name} in ${business.address.cityFull}.`,
};

export default function GalleryPage() {
  return (
    <div>
      {/* Header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / Gallery
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Our Work</h1>
          <p className="text-white/60 mt-2 text-sm">
            Browse our selection of trophies, plaques, awards, and custom gifts.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <GalleryGrid images={galleryImages} />
      </div>

      <ContactCTA />
    </div>
  );
}
