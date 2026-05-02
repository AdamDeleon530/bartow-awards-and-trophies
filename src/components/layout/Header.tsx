"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ShoppingCart, Menu, X, Phone, Mail, ChevronDown, Search } from "lucide-react";
import { useQuote } from "@/contexts/QuoteContext";
import { categories } from "@/data/categories";

export default function Header() {
  const { totalItems, toggleCart } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setCatalogOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/catalog?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}>
      {/* Top bar */}
      <div style={{ background: "var(--navy)" }} className="text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-5">
            <a href="tel:8635343557" className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Phone size={13} />
              <span>(863) 534-3557</span>
            </a>
            <a href="mailto:sam@mcbroomsstamps.com" className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Mail size={13} />
              <span>sam@mcbroomsstamps.com</span>
            </a>
          </div>
          <span className="text-white/60 text-xs">Mon–Fri 10am–5:30pm · Bartow, FL</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex flex-col leading-tight">
            <span className="font-bold text-xl tracking-tight" style={{ fontFamily: "'Playfair Display', serif", color: "var(--navy)" }}>
              Bartow Awards
            </span>
            <span className="text-xs tracking-widest uppercase font-semibold" style={{ color: "var(--gold)" }}>
              &amp; Trophies
            </span>
          </Link>

          {/* Center nav (desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium" ref={megaRef}>
            <div className="relative">
              <button
                onClick={() => setCatalogOpen((o) => !o)}
                onMouseEnter={() => setCatalogOpen(true)}
                className="flex items-center gap-1 py-5 link-underline transition-colors hover:text-amber-700"
                style={{ color: catalogOpen ? "var(--gold)" : "var(--charcoal)" }}
              >
                Catalog <ChevronDown size={14} className={`transition-transform ${catalogOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega menu */}
              {catalogOpen && (
                <div
                  onMouseLeave={() => setCatalogOpen(false)}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-white rounded-b-xl shadow-2xl border border-gray-100 p-6 grid grid-cols-3 gap-3 z-50"
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/catalog/${cat.slug}`}
                      onClick={() => setCatalogOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-amber-50 transition-colors group"
                    >
                      <span className="text-xl">{cat.icon}</span>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-amber-700 transition-colors">{cat.name}</span>
                    </Link>
                  ))}
                  <div className="col-span-3 pt-3 mt-1 border-t border-gray-100 flex justify-between items-center">
                    <Link
                      href="/catalog"
                      onClick={() => setCatalogOpen(false)}
                      className="text-sm font-semibold hover:underline"
                      style={{ color: "var(--gold)" }}
                    >
                      View All Categories →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className="py-5 link-underline hover:text-amber-700 transition-colors">About</Link>
            <Link href="/contact" className="py-5 link-underline hover:text-amber-700 transition-colors">Contact</Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="hidden md:flex items-center">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products…"
                  className="border border-gray-300 rounded-l-full text-sm px-4 py-1.5 w-48 focus:outline-none focus:border-amber-500"
                />
                <button type="submit" className="border border-l-0 border-gray-300 rounded-r-full px-3 py-1.5 hover:bg-gray-50">
                  <Search size={15} />
                </button>
                <button type="button" onClick={() => setSearchOpen(false)} className="ml-1 text-gray-400 hover:text-gray-700">
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100 transition-colors text-gray-600"
              >
                <Search size={18} />
              </button>
            )}

            {/* Quote cart button */}
            <button
              onClick={() => toggleCart()}
              className="relative flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white transition-colors"
              style={{ background: "var(--navy)" }}
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Quote List</span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 text-xs rounded-full flex items-center justify-center font-bold text-white"
                  style={{ background: "var(--gold)" }}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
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
          <div className="md:hidden border-t border-gray-100 bg-white pb-4">
            <form onSubmit={handleSearch} className="px-4 pt-4 pb-2 flex gap-2">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products…"
                className="flex-1 border border-gray-300 rounded-full text-sm px-4 py-2 focus:outline-none focus:border-amber-500"
              />
              <button type="submit" className="px-3 py-2 rounded-full text-white text-sm font-medium" style={{ background: "var(--navy)" }}>
                <Search size={15} />
              </button>
            </form>
            <div className="px-4 py-2 grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/catalog/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-amber-50 text-sm font-medium text-gray-700"
                >
                  <span>{cat.icon}</span> {cat.name}
                </Link>
              ))}
            </div>
            <div className="px-4 pt-2 border-t border-gray-100 mt-2 flex gap-4 text-sm font-medium text-gray-700">
              <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
