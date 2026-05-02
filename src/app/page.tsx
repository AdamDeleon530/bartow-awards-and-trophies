import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Phone, Star, CheckCircle } from "lucide-react";
import CategoryCard from "@/components/catalog/CategoryCard";
import ProductCard from "@/components/catalog/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
const featuredCategories = categories.slice(0, 8);

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "var(--navy)" }}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
            backgroundSize: "30px 30px"
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5"
              style={{ background: "rgba(200,151,30,0.15)", color: "var(--gold-light)", border: "1px solid rgba(200,151,30,0.3)" }}>
              <Award size={12} /> Serving Bartow, FL since 1985
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Awards, Trophies &<br />
              <span style={{ color: "var(--gold-light)" }}>Custom Engraving</span>
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl mb-8">
              Browse our full catalog of trophies, plaques, medals, acrylic awards, name badges, and gifts.
              Pick what you love — we&apos;ll handle the rest.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                href="/catalog"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-sm transition-colors"
                style={{ background: "var(--gold)" }}
              >
                Browse Catalog <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white/90 text-sm border border-white/30 hover:bg-white/10 transition-colors"
              >
                <Phone size={14} /> Contact Us
              </Link>
            </div>
          </div>

          {/* Hero image collage */}
          <div className="flex-shrink-0 grid grid-cols-2 gap-3 w-full max-w-sm">
            {categories.slice(0, 4).map((cat, i) => (
              <Link key={cat.id} href={`/catalog/${cat.slug}`}
                className={`relative rounded-2xl overflow-hidden block ${i === 0 ? "row-span-2" : ""}`}
                style={{ aspectRatio: i === 0 ? "4/5" : "1/1" }}>
                <Image src={cat.imageUrl} alt={cat.name} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="200px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 left-2 text-xs text-white font-semibold">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Gold divider */}
        <div className="divider-gold" />
      </section>

      {/* ── TRUST BAR ──────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Award size={20} />, label: "40+ Years Experience" },
            { icon: <Star size={20} />, label: "Custom Engraving" },
            { icon: <CheckCircle size={20} />, label: "12 Product Categories" },
            { icon: <Phone size={20} />, label: "Personal Service" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 justify-center md:justify-start">
              <span style={{ color: "var(--gold)" }}>{item.icon}</span>
              <span className="text-sm font-semibold text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────────────────────── */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Shop by Category</h2>
          <div className="divider-gold mx-auto mt-3 w-24" />
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">
            From classic trophies to custom rubber stamps — browse our full range of award and recognition products.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/catalog"
            className="btn-navy-outline inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
          >
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ──────────────────────────────────────────── */}
      <section style={{ background: "var(--gold-pale)" }} className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Products</h2>
            <div className="divider-gold mx-auto mt-3 w-24" />
            <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">
              Add items you like to your quote list, then send us a message. We&apos;ll get back to you with details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-colors hover:opacity-90"
              style={{ background: "var(--navy)" }}
            >
              Browse Full Catalog <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
          <div className="divider-gold mx-auto mb-10 w-24" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Browse the Catalog", desc: "Explore our 12 categories of awards, trophies, plaques, and more." },
              { step: "02", title: "Add to Your Quote List", desc: "Click “Add to Quote” on any items you like. Adjust quantities as needed." },
              { step: "03", title: "Send Us Your Request", desc: "Submit your list with a message. We'll contact you with details and engraving options." },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white mb-4"
                  style={{ background: "var(--navy)" }}>
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity"
              style={{ background: "var(--gold)" }}
            >
              Start Browsing <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ────────────────────────────────────────────────── */}
      <section className="py-14 px-4" style={{ background: "var(--navy)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Have a Question?</h2>
          <p className="text-white/70 mb-6">
            Give us a call or send an email. We&apos;ve been helping customers find the perfect award for every occasion since 1985.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:8635343557"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors text-sm">
              <Phone size={14} /> (863) 534-3557
            </a>
            <a href="mailto:sam@mcbroomsstamps.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity"
              style={{ background: "var(--gold)" }}>
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
