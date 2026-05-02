import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="mb-4">
            <p className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Bartow Awards</p>
            <p className="text-sm tracking-widest uppercase font-semibold" style={{ color: "var(--gold-light)" }}>& Trophies</p>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Serving Bartow, Florida and beyond since 1985. Custom engraving, trophies, plaques, badges, and more.
          </p>
          <div className="divider-gold" />
        </div>

        {/* Catalog links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--gold-light)" }}>
            Product Catalog
          </h3>
          <ul className="space-y-2">
            {categories.slice(0, 7).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="text-sm text-white/70 hover:text-white transition-colors link-underline"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* More catalog links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-transparent">—</h3>
          <ul className="space-y-2">
            {categories.slice(7).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="text-sm text-white/70 hover:text-white transition-colors link-underline"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/catalog" className="text-sm font-semibold hover:underline" style={{ color: "var(--gold-light)" }}>
                All Categories →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--gold-light)" }}>
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2.5">
              <MapPin size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
              <span>1560 N. Park Avenue<br />Bartow, Florida 33830</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={15} className="flex-shrink-0" style={{ color: "var(--gold)" }} />
              <a href="tel:8635343557" className="hover:text-white transition-colors">(863) 534-3557</a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={15} className="flex-shrink-0" style={{ color: "var(--gold)" }} />
              <a href="mailto:sam@mcbroomsstamps.com" className="hover:text-white transition-colors break-all">
                sam@mcbroomsstamps.com
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
              <span>Mon–Fri: 10am–5:30pm<br />(Closed 1–2pm daily)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Bartow Awards &amp; Trophies. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-white/70 transition-colors">About</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Contact</Link>
            <Link href="/quote" className="hover:text-white/70 transition-colors">Request a Quote</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
