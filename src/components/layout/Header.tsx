"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { business } from "@/config/business";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}>
      {/* Top bar */}
      <div style={{ background: "var(--navy)" }} className="text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-5">
            <a href={business.phone.href} className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Phone size={13} />
              <span>{business.phone.display}</span>
            </a>
            <a href={business.email.href} className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Mail size={13} />
              <span>{business.email.display}</span>
            </a>
          </div>
          <span className="text-white/60 text-xs">{business.hours.short} · {business.address.city}</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex flex-col leading-tight">
            <span className="font-bold text-xl tracking-tight" style={{ color: "var(--navy)" }}>
              {business.namePrimary}
            </span>
            <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "var(--gold)" }}>
              {business.nameSuffix}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/catalog" className="py-5 link-underline hover:text-amber-700 transition-colors">Catalog</Link>
            <Link href="/gallery" className="py-5 link-underline hover:text-amber-700 transition-colors">Gallery</Link>
            <Link href="/about" className="py-5 link-underline hover:text-amber-700 transition-colors">About</Link>
            <Link href="/contact" className="py-5 link-underline hover:text-amber-700 transition-colors">Contact</Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={business.phone.href}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white transition-colors hover:opacity-90"
              style={{ background: "var(--navy)" }}
            >
              <Phone size={15} /> Call Us
            </a>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white pb-4 px-4 pt-3 flex gap-5 text-sm font-medium text-gray-700">
            <Link href="/catalog" onClick={() => setMobileOpen(false)}>Catalog</Link>
            <Link href="/gallery" onClick={() => setMobileOpen(false)}>Gallery</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          </div>
        )}
      </div>
    </header>
  );
}
