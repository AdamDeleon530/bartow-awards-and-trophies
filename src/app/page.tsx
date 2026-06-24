import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Phone,
  Star,
  CheckCircle,
  Search,
  Pencil,
  Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import HeroSplash from "@/components/home/HeroSplash";
import PageReveal from "@/components/home/PageReveal";
import ScrollReveal from "@/components/home/ScrollReveal";
import {
  fetchTrustItems,
  fetchMediaBySlug,
  fetchWpGallery,
  stripHtml,
  type WpMedia,
} from "@/lib/wordpress";
import { fetchPageContent } from "@/lib/content";
import { getBusinessConfig } from "@/lib/config";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Star,
  CheckCircle,
  Phone,
};

const CATEGORY_CARDS = [
  {
    id: "trophies",
    label: "Trophies",
    desc: "From youth sports to championship seasons, a trophy for every victory.",
  },
  {
    id: "plaques",
    label: "Plaques",
    desc: "Elegant engraved plaques for retirements, milestones, and deep appreciation.",
  },
  {
    id: "awards",
    label: "Awards",
    desc: "Distinctive pieces for corporate, academic, and personal achievement.",
  },
  {
    id: "figurines",
    label: "Figurines",
    desc: "Custom figurines that capture the sport and spirit of the honoree.",
  },
];

const HOW_IT_WORKS = [
  {
    Icon: Search,
    step: "01",
    title: "Browse & Choose",
    body: "Explore our full catalog online or stop by the store in Bartow to see everything in person.",
  },
  {
    Icon: Pencil,
    step: "02",
    title: "Add Your Personal Touch",
    body: "We engrave names, dates, logos, and custom messages right here in our shop.",
  },
  {
    Icon: Package,
    step: "03",
    title: "Pick Up in Days",
    body: "Most orders are ready within a few business days — stop by and we'll have it waiting.",
  },
];

export async function generateMetadata() {
  const page = await fetchPageContent("home");
  return {
    title: page?.seo.title || "Bartow Awards & Gifts",
    description: page?.seo.description || "",
  };
}

export default async function HomePage() {
  const [page, wpTrustItems, kittysImage, business, galleryItems] =
    await Promise.all([
      fetchPageContent("home"),
      fetchTrustItems(),
      fetchMediaBySlug("kittys_corner"),
      getBusinessConfig(),
      fetchWpGallery(),
    ]);

  const trustItems: { icon: string; label: string }[] = wpTrustItems.map(
    (item) => ({
      icon: item.icon_name ?? "Award",
      label: stripHtml(item.title.rendered),
    }),
  );

  const teamPhoto =
    galleryItems.find(
      (m) => stripHtml(m.caption.rendered).toLowerCase() === "team_photo",
    ) ?? null;

  const EXCLUDED_FROM_PREVIEW = new Set(["kittys_corner", "team_photo"]);

  // First image per category for the category cards
  const galleryByCategory = new Map<string, WpMedia>();
  galleryItems.forEach((item) => {
    const cat = stripHtml(item.caption.rendered).toLowerCase();
    if (!EXCLUDED_FROM_PREVIEW.has(cat) && !galleryByCategory.has(cat))
      galleryByCategory.set(cat, item);
  });

  // Up to 6 non-kittys_corner/team_photo images for the gallery preview
  const previewImages = galleryItems
    .filter(
      (m) =>
        !EXCLUDED_FROM_PREVIEW.has(stripHtml(m.caption.rendered).toLowerCase()),
    )
    .slice(0, 6);

  return (
    <>
      <HeroSplash />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-4 py-24 md:py-32 text-center">
          <div className="flex justify-center mb-8">
            <Image
              src="https://bartowawards.com/wp-content/uploads/2026/06/Untitled-June-24-2026-at-18.27.18.png"
              alt="Bartow Awards & Gifts logo"
              width={300}
              height={300}
              className="object-contain w-36 md:w-64"
              priority
            />
          </div>

          {page?.hero_badge && (
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{
                background: "rgba(200,151,30,0.15)",
                color: "var(--gold-light)",
                border: "1px solid rgba(200,151,30,0.3)",
              }}
            >
              <Award size={12} /> {page.hero_badge}
            </div>
          )}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
            {page?.title}
            <br />
            <span style={{ color: "var(--gold-light)" }}>
              {page?.heading_highlight}
            </span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            {page?.excerpt}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm transition-colors"
              style={{ background: "var(--gold)" }}
            >
              {page?.cta_primary_label || "Browse Our Catalog"}{" "}
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white/90 text-sm border border-white/30 hover:bg-white/10 transition-colors"
            >
              <Phone size={14} /> {page?.cta_secondary_label || "Get a Quote"}
            </Link>
          </div>
        </div>

        {business.facebookUrl && (
          <a
            href={business.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-xs font-semibold"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            Follow Us
          </a>
        )}

        <div className="divider-gold" />
      </section>

      <PageReveal>
        {/* ── TRUST BAR ──────────────────────────────────────────────── */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap justify-center gap-x-14 gap-y-4">
            {trustItems.map((item) => {
              const Icon = ICON_MAP[item.icon] ?? Award;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span style={{ color: "var(--gold)" }}>
                    <Icon size={20} />
                  </span>
                  <span className="text-sm font-semibold text-gray-700">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── WHAT WE CREATE ─────────────────────────────────────────── */}
        <section className="py-20 px-4" style={{ background: "var(--cream)" }}>
          <div className="max-w-6xl mx-auto">
            <ScrollReveal className="text-center mb-12">
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--gold)" }}
              >
                Our Work
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Built for Every Occasion
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
                From the little league player to the retiring executive, we
                craft recognition that actually means something.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {CATEGORY_CARDS.map((cat, i) => {
                const img = galleryByCategory.get(cat.id);
                return (
                  <ScrollReveal key={cat.id} delay={i * 80}>
                    <Link
                      href="/catalog"
                      className="group relative flex flex-col justify-end overflow-hidden rounded-2xl shadow-md"
                      style={{ aspectRatio: "3/4" }}
                    >
                      {img ? (
                        <>
                          <Image
                            src={img.source_url}
                            alt={img.alt_text || cat.label}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        </>
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{ background: "var(--navy)" }}
                        />
                      )}
                      <div className="relative z-10 p-5">
                        <p className="text-white font-bold text-lg leading-tight mb-1">
                          {cat.label}
                        </p>
                        <p className="text-white/70 text-xs leading-snug hidden sm:block">
                          {cat.desc}
                        </p>
                        <span
                          className="inline-flex items-center gap-1 mt-3 text-xs font-semibold"
                          style={{ color: "var(--gold-light)" }}
                        >
                          Browse <ArrowRight size={11} />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ───────────────────────────────────────────── */}
        <section className="py-20 px-4" style={{ background: "var(--navy)" }}>
          <div className="max-w-5xl mx-auto">
            <ScrollReveal className="text-center mb-14">
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--gold)" }}
              >
                The Process
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Simple from Start to Finish
              </h2>
              <p className="text-white/60 max-w-md mx-auto text-sm leading-relaxed">
                Getting a custom award shouldn&apos;t be complicated.
                Here&apos;s how we make it easy.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOW_IT_WORKS.map(({ Icon, step, title, body }, i) => (
                <ScrollReveal key={title} delay={i * 120}>
                  <div
                    className="relative p-8 rounded-2xl h-full"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <p
                      className="text-5xl font-black mb-5 leading-none select-none"
                      style={{ color: "rgba(200,151,30,0.18)" }}
                    >
                      {step}
                    </p>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-5"
                      style={{ background: "rgba(200,151,30,0.15)" }}
                    >
                      <Icon size={18} style={{ color: "var(--gold-light)" }} />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">
                      {title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── GALLERY PREVIEW ────────────────────────────────────────── */}
        {previewImages.length > 0 && (
          <section className="py-20 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal className="text-center mb-10">
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  Our Gallery
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  Take a Look at Our Work
                </h2>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  Every piece is made right here in Bartow with care and
                  attention to detail.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
                {previewImages.map((img, i) => (
                  <ScrollReveal key={img.id} delay={i * 55}>
                    <Link
                      href="/gallery"
                      className="group block aspect-square relative overflow-hidden rounded-2xl"
                    >
                      <Image
                        src={img.source_url}
                        alt={img.alt_text || "Gallery item"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </Link>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal className="text-center" delay={200}>
                <Link
                  href="/gallery"
                  className="btn-navy-outline inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm"
                >
                  See the Full Gallery <ArrowRight size={14} />
                </Link>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* ── CREW PHOTO ─────────────────────────────────────────────── */}
        {teamPhoto && (
          <section
            className="py-20 px-4"
            style={{ background: "var(--cream)" }}
          >
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-14">
              {/* Polaroid card */}
              <ScrollReveal
                from="left"
                className="flex-shrink-0 flex justify-center"
              >
                <div
                  style={{
                    transform: "rotate(-3deg)",
                    transformOrigin: "center",
                  }}
                >
                  <div
                    className="relative bg-white shadow-2xl"
                    style={{
                      padding: "12px 12px 24px",
                      width: "340px",
                      maxWidth: "90vw",
                    }}
                  >
                    {/* gold pin */}
                    <div
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full shadow-md z-10 border-2 border-white"
                      style={{ background: "var(--gold)" }}
                    />
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: "1/1" }}
                    >
                      <Image
                        src={teamPhoto.source_url}
                        alt={
                          teamPhoto.alt_text || "The Bartow Awards & Gifts crew"
                        }
                        fill
                        className="object-cover"
                        sizes="340px"
                      />
                    </div>
                    <p
                      className="text-center mt-3 text-gray-500 text-sm"
                      style={{
                        fontFamily: "Georgia, serif",
                        fontStyle: "italic",
                      }}
                    >
                      The crew ✌️
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Copy */}
              <ScrollReveal from="right" delay={120}>
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "var(--gold)" }}
                >
                  Who We Are
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5 leading-tight">
                  A Shop That Cares About Every Order
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Bartow Awards &amp; Gifts is a family-owned shop right here in
                  the community. Every order gets personal attention — because
                  when you&apos;re celebrating a milestone, it deserves to be
                  done right.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Whether you need trophies for your little league team or a
                  custom plaque for a retiring colleague, we treat every piece
                  like it matters — because to you, it does.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-semibold text-sm"
                  style={{ color: "var(--navy)" }}
                >
                  Meet the Team <ArrowRight size={14} />
                </Link>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* ── KITTY'S CORNER ─────────────────────────────────────────── */}
        {kittysImage && (
          <section className="py-14 px-4 bg-white">
            <div className="max-w-3xl mx-auto">
              <ScrollReveal>
                <Link
                  href="/gallery?filter=kittys_corner"
                  className="group flex flex-col overflow-hidden rounded-3xl shadow-lg"
                  style={{ background: "var(--cream)" }}
                >
                  <div className="relative w-full aspect-square overflow-hidden">
                    <Image
                      src={kittysImage.src}
                      alt={kittysImage.alt || "Kitty's Corner gift shop"}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 768px"
                    />
                  </div>
                  <div className="flex flex-col items-center text-center px-6 py-8">
                    <p
                      className="text-xs font-semibold uppercase tracking-widest mb-3"
                      style={{ color: "var(--gold)" }}
                    >
                      Now Inside Our Store
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                      Kitty&apos;s Corner
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md">
                      A charming gift shop tucked inside Bartow Awards &amp;
                      Gifts. Browse unique gifts, seasonal décor, and
                      one-of-a-kind finds.
                    </p>
                    <span
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full text-white transition-opacity group-hover:opacity-90"
                      style={{ background: "var(--navy)" }}
                    >
                      See the Collection <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            </div>
          </section>
        )}

        <ContactCTA />
      </PageReveal>
    </>
  );
}
