import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { getBusinessConfig } from "@/lib/config";

export default async function Footer() {
  const business = await getBusinessConfig();

  return (
    <footer style={{ background: "var(--navy)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="mb-4">
            <p className="text-xl font-bold">{business.namePrimary}</p>
            <p className="text-sm tracking-widest uppercase font-semibold" style={{ color: "var(--gold-light)" }}>{business.nameSuffix}</p>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-4">
            Serving {business.address.cityFull} and beyond since {business.founded}. {business.footer.tagline}
          </p>
          <div className="divider-gold" />
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--gold-light)" }}>
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link href="/catalog" className="hover:text-white transition-colors link-underline">Browse Catalog</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors link-underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors link-underline">Contact Us</Link></li>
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
              <a
                href="https://www.google.com/maps/search/?api=1&query=1560+N+Park+Ave+Bartow+FL+33830"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {business.address.line1}<br />{business.address.line2}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Phone size={15} className="flex-shrink-0" style={{ color: "var(--gold)" }} />
              <a href={business.phone.href} className="hover:text-white transition-colors">{business.phone.display}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={15} className="flex-shrink-0" style={{ color: "var(--gold)" }} />
              <a href={business.email.href} className="hover:text-white transition-colors break-all">{business.email.display}</a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
              <span>
                {business.hours.detail.split("·").map((h) => (
                  <span key={h} className="block">{h.trim()}</span>
                ))}
                <span className="block opacity-60 text-xs mt-0.5">({business.hours.note})</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-white/70 transition-colors">About</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Contact</Link>
            <a
              href="https://thenordicnerd.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors"
            >
              Powered by The Nordic Nerd
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
