import { Metadata } from "next";
import Link from "next/link";
import { Award, Clock, MapPin, Heart, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Bartow Awards & Trophies",
  description: "Serving Bartow, Florida since 1985 with custom trophies, plaques, medals, engraving, and awards for every occasion.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / About
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">About Bartow Awards &amp; Trophies</h1>
          <p className="text-white/60 mt-2">Your local award and engraving specialists since 1985.</p>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Story</h2>
          <div className="divider-gold mx-auto w-20" />
        </div>
        <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-base">
          <p>
            Bartow Awards &amp; Trophies — formerly McBroom&apos;s Stamps — has been serving Bartow, Florida and the surrounding Polk County area since 1985.
            For over four decades we&apos;ve helped schools, sports leagues, businesses, military organizations, and individuals celebrate their achievements
            with quality custom awards.
          </p>
          <p>
            We specialize in engraving and personalization across a wide range of products: trophies, plaques, medals, acrylic awards,
            crystal and glass pieces, name badges, rubber stamps, keepsake boxes, leatherette journals, clocks, and more.
            Every product we offer can be customized with your text, logo, or artwork.
          </p>
          <p>
            We believe that recognition matters — whether it&apos;s a Little League trophy, a retirement plaque, a military shadow box, or a business award,
            the right piece makes the moment last. We&apos;re proud to be the people behind those moments for Bartow families and organizations.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "var(--gold-pale)" }} className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Clock size={24} />, title: "40+ Years", desc: "Established in 1985, we have decades of experience with custom awards and engraving." },
              { icon: <Award size={24} />, title: "12 Categories", desc: "From trophies to rubber stamps, we carry a full range of recognition products." },
              { icon: <MapPin size={24} />, title: "Local & Personal", desc: "Walk in or call us. We know our customers and take pride in personalized service." },
              { icon: <Heart size={24} />, title: "Quality First", desc: "We source quality products and stand behind every piece we engrave and sell." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 card-hover text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ background: "var(--navy)", color: "var(--gold-light)" }}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--navy)" }} className="py-14 px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
        <p className="text-white/60 mb-6 max-w-md mx-auto text-sm">
          Browse our catalog, build your quote list, and send us a message. We&apos;ll handle the rest.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/catalog" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity" style={{ background: "var(--gold)" }}>
            Browse Catalog <ArrowRight size={14} />
          </Link>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white/90 text-sm border border-white/30 hover:bg-white/10 transition-colors">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
