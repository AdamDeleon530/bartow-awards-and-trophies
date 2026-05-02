"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Fuse from "fuse.js";
import { Search, X, ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { categories } from "@/data/categories";

interface Props {
  products: Product[];
}

const fuseOptions = {
  keys: [
    { name: "name", weight: 3 },
    { name: "description", weight: 1 },
    { name: "sku", weight: 2 },
    { name: "tags", weight: 1 },
    { name: "sports", weight: 1 },
    { name: "subcategory", weight: 1 },
  ],
  threshold: 0.35,
  includeScore: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
};

export default function GlobalSearch({ products }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const fuse = useMemo(() => new Fuse(products, fuseOptions), [products]);

  const results = useMemo(() => {
    if (!query.trim() || query.trim().length < 2) return [];
    return fuse.search(query.trim()).slice(0, 8).map((r) => r.item);
  }, [fuse, query]);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
    setOpen(true);
  }

  function getCategorySlug(categoryId: string) {
    return categories.find((c) => c.id === categoryId)?.slug ?? "catalog";
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={handleChange}
          onFocus={() => setOpen(true)}
          placeholder="Search all products — trophies, plaques, medals, SKUs…"
          className="w-full pl-11 pr-10 py-3.5 text-sm border-2 border-gray-200 rounded-2xl bg-white focus:outline-none focus:border-yellow-400 shadow-sm transition-colors"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setOpen(false); inputRef.current?.focus(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Dropdown results */}
      {open && query.trim().length >= 2 && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-2xl border border-gray-100 shadow-xl z-50 overflow-hidden">
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-gray-400">
              No products found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <>
              <ul>
                {results.map((p) => (
                  <li key={p.id} className="border-b border-gray-50 last:border-0">
                    <Link
                      href={`/product/${p.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-amber-50 transition-colors"
                    >
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image src={p.imageUrl} alt={p.name} fill className="object-cover" sizes="48px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
                        <p className="text-xs text-gray-400 font-mono">{p.sku}</p>
                        <p className="text-xs text-gray-500 truncate capitalize">
                          {categories.find((c) => c.id === p.categoryId)?.name}
                          {p.sports && p.sports.length > 0 ? ` · ${p.sports.slice(0, 2).join(", ")}` : ""}
                        </p>
                      </div>
                      <ArrowRight size={13} className="text-gray-300 flex-shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100">
                <Link
                  href={`/catalog?search=${encodeURIComponent(query)}`}
                  onClick={() => setOpen(false)}
                  className="text-xs font-semibold flex items-center gap-1 hover:underline"
                  style={{ color: "var(--navy)" }}
                >
                  <Search size={11} /> See all results for &ldquo;{query}&rdquo;
                  <ArrowRight size={11} />
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
