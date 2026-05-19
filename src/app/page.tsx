import Link from "next/link";
import { ArrowRight, Award, Phone, Star, CheckCircle } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import RssFeed from "@/components/home/RssFeed";

export default function HomePage() {
  return (
    <>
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
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{
              background: "rgba(200,151,30,0.15)",
              color: "var(--gold-light)",
              border: "1px solid rgba(200,151,30,0.3)",
            }}
          >
            <Award size={12} /> Serving Bartow, FL since 1985
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
            Bartow Awards &amp; Gifts —<br />
            <span style={{ color: "var(--gold-light)" }}>Custom Engraving</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
            Browse our full catalog of trophies, plaques, medals, acrylic
            awards, name badges, and gifts. Pick what you love — we&apos;ll
            handle the rest.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm transition-colors"
              style={{ background: "var(--gold)" }}
            >
              Browse Catalog <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white/90 text-sm border border-white/30 hover:bg-white/10 transition-colors"
            >
              <Phone size={14} /> Contact Us
            </Link>
          </div>
        </div>

        <div className="divider-gold" />
      </section>

      {/* ── TRUST BAR ──────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Award size={20} />, label: "40+ Years Experience" },
            { icon: <Star size={20} />, label: "Custom Engraving" },
            { icon: <CheckCircle size={20} />, label: "9 Product Catalogs" },
            { icon: <Phone size={20} />, label: "Personal Service" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 justify-center md:justify-start"
            >
              <span style={{ color: "var(--gold)" }}>{item.icon}</span>
              <span className="text-sm font-semibold text-gray-700">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <RssFeed />

      <ContactCTA />
    </>
  );
}
