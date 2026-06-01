import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Phone, Star, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import RssFeed from "@/components/home/RssFeed";
import { fetchTrustItems, fetchMediaBySlug, stripHtml } from "@/lib/wordpress";
import { fetchPageContent } from "@/lib/content";

const ICON_MAP: Record<string, LucideIcon> = { Award, Star, CheckCircle, Phone };

export async function generateMetadata() {
  const page = await fetchPageContent("home");
  return {
    title: page?.seo.title || "Bartow Awards & Gifts",
    description: page?.seo.description || "",
  };
}

export default async function HomePage() {
  const [page, wpTrustItems, kittysImage] = await Promise.all([
    fetchPageContent("home"),
    fetchTrustItems(),
    fetchMediaBySlug("kittys_corner"),
  ]);

  const trustItems: { icon: string; label: string }[] = wpTrustItems.map((item) => ({
    icon: item.icon_name ?? "Award",
    label: stripHtml(item.title.rendered),
  }));

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "var(--navy)" }}>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-4 py-24 md:py-32 text-center">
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
            {page?.title}<br />
            <span style={{ color: "var(--gold-light)" }}>{page?.heading_highlight}</span>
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
              {page?.cta_primary_label || "Browse Our Catalog"} <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white/90 text-sm border border-white/30 hover:bg-white/10 transition-colors"
            >
              <Phone size={14} /> {page?.cta_secondary_label || "Get a Quote"}
            </Link>
          </div>
        </div>

        <div className="divider-gold" />
      </section>

      {/* ── TRUST BAR ──────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap justify-center gap-x-14 gap-y-4">
          {trustItems.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? Award;
            return (
              <div key={item.label} className="flex items-center gap-2.5">
                <span style={{ color: "var(--gold)" }}>
                  <Icon size={20} />
                </span>
                <span className="text-sm font-semibold text-gray-700">{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <RssFeed />

      {/* ── KITTY'S CORNER ─────────────────────────────────────────────── */}
      {kittysImage && (
        <section className="py-14 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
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
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
                  Now Inside Our Store
                </p>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Kitty&apos;s Corner
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md">
                  A charming gift shop tucked inside Bartow Awards &amp; Gifts. Browse unique gifts, seasonal décor, and one-of-a-kind finds.
                </p>
                <span
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full text-white transition-opacity group-hover:opacity-90"
                  style={{ background: "var(--navy)" }}
                >
                  See the Collection <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
