import { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import GalleryGrid from "./GalleryGrid";
import { galleryImages, type GalleryImage, type GalleryCategory } from "@/data/gallery";
import { fetchWpGallery } from "@/lib/wordpress";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `Gallery | ${business.name}`,
  description: `Browse our gallery of custom trophies, plaques, awards, and figurines made at ${business.name} in ${business.address.cityFull}.`,
};

const validCategories = new Set(["trophies", "plaques", "awards", "figurines"]);

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

export default async function GalleryPage() {
  const wpMedia = await fetchWpGallery();

  // Map WordPress media to GalleryImage — fall back to static data if WordPress has none
  const images: GalleryImage[] =
    wpMedia.length > 0
      ? wpMedia.map((m) => {
          const cat = stripHtml(m.caption.rendered).toLowerCase() as GalleryCategory;
          return {
            id: String(m.id),
            src: m.source_url,
            alt: m.alt_text || "",
            caption: stripHtml(m.description.rendered) || undefined,
            category: validCategories.has(cat) ? cat : "awards",
          };
        })
      : galleryImages;

  return (
    <>
      <div className="pb-20">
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
          <GalleryGrid images={images} />
        </div>
      </div>

      {/* Sticky contact bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 backdrop-blur-md"
        style={{ background: "rgba(10,27,60,0.92)" }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white text-sm font-medium">
            See something you like? <span className="text-white/60 font-normal">Give us a call or send a message.</span>
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={business.phone.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              <Phone size={13} /> {business.phone.display}
            </a>
            <a
              href={business.email.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              style={{ background: "var(--gold)" }}
            >
              <Mail size={13} /> Email Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
