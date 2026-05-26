import Link from "next/link";
import { ArrowRight, Award, Phone, Star, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import RssFeed from "@/components/home/RssFeed";
import { fetchTrustItems, stripHtml } from "@/lib/wordpress";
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
  const [page, wpTrustItems] = await Promise.all([
    fetchPageContent("home"),
    fetchTrustItems(),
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
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {trustItems.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? Award;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2.5 justify-center md:justify-start"
              >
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
      <ContactCTA />
    </>
  );
}
