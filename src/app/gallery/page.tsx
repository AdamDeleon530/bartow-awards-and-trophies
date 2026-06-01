import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import GalleryGrid from "./GalleryGrid";
import { type GalleryImage, type GalleryCategory, galleryCategories } from "@/data/gallery";
import { fetchWpGallery } from "@/lib/wordpress";
import { getBusinessConfig } from "@/lib/config";
import { fetchPageContent } from "@/lib/content";

export async function generateMetadata() {
  const page = await fetchPageContent("gallery");
  return {
    title: page?.seo.title || "Gallery | Bartow Awards & Gifts",
    description: page?.seo.description || "",
  };
}

const validCategories = new Set<string>(galleryCategories.map((c) => c.id).filter((id) => id !== "all"));

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const initialCategory: GalleryCategory | "all" =
    filter && validCategories.has(filter) ? (filter as unknown as GalleryCategory) : "all";

  const [business, page, wpMedia] = await Promise.all([
    getBusinessConfig(),
    fetchPageContent("gallery"),
    fetchWpGallery(),
  ]);

  const images: GalleryImage[] = wpMedia.map((m) => {
    const cat = stripHtml(m.caption.rendered).toLowerCase() as GalleryCategory;
    return {
      id: String(m.id),
      src: m.source_url,
      alt: m.alt_text || "",
      caption: stripHtml(m.description.rendered) || undefined,
      category: validCategories.has(cat) ? cat : "awards",
    };
  });

  return (
    <>
      <div className="pb-20">
        <div style={{ background: "var(--navy)" }} className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-sm text-white/50 mb-2">
              <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / Gallery
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{page?.title || "Gallery"}</h1>
            <p className="text-white/60 mt-2 text-sm">{page?.excerpt}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          <GalleryGrid images={images} initialCategory={initialCategory} />
        </div>
      </div>

      {/* Sticky contact bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 backdrop-blur-md"
        style={{ background: "rgba(10,27,60,0.92)" }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white text-sm font-medium">{page?.sticky_bar_text}</p>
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
              <Mail size={13} /> {business.cta.emailLabel}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
