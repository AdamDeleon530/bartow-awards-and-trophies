"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Fuse from "fuse.js";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

interface Props {
  products: Product[];
  allSports: string[];
  allMaterials: string[];
  allTags: string[];
}

const PAGE_SIZE = 24;

const fuseOptions = {
  keys: [
    { name: "name", weight: 3 },
    { name: "description", weight: 1.5 },
    { name: "sku", weight: 2 },
    { name: "tags", weight: 1 },
    { name: "sports", weight: 1 },
    { name: "subjects", weight: 1 },
    { name: "subcategory", weight: 1 },
  ],
  threshold: 0.35,
  includeScore: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
};

export default function CatalogBrowser({ products, allSports, allMaterials, allTags }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read initial state from URL
  const [query, setQuery] = useState(() => searchParams.get("search") ?? "");
  const [sport, setSport] = useState(() => searchParams.get("sport") ?? "");
  const [material, setMaterial] = useState(() => searchParams.get("material") ?? "");
  const [tag, setTag] = useState(() => searchParams.get("tag") ?? "");
  const [featuredOnly, setFeaturedOnly] = useState(() => searchParams.get("featured") === "1");
  const [page, setPage] = useState(() => Math.max(1, parseInt(searchParams.get("page") ?? "1", 10)));
  const [filterOpen, setFilterOpen] = useState(false);

  // Sync URL whenever filters change
  const syncUrl = useCallback(
    (overrides: Record<string, string | null> = {}) => {
      const params = new URLSearchParams();
      const vals: Record<string, string> = {
        search: query,
        sport,
        material,
        tag,
        featured: featuredOnly ? "1" : "",
        page: page > 1 ? String(page) : "",
        ...Object.fromEntries(
          Object.entries(overrides).filter(([, v]) => v !== null) as [string, string][]
        ),
      };
      // Apply null overrides (deletions)
      Object.entries(overrides).forEach(([k, v]) => { if (v === null) delete vals[k]; });

      Object.entries(vals).forEach(([k, v]) => { if (v) params.set(k, v); });
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, query, sport, material, tag, featuredOnly, page]
  );

  // Debounced search sync
  useEffect(() => {
    const t = setTimeout(() => syncUrl({ page: null }), 300);
    return () => clearTimeout(t);
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { syncUrl({ page: null }); setPage(1); }, [sport, material, tag, featuredOnly]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { syncUrl(); }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

  // Build Fuse index
  const fuse = useMemo(() => new Fuse(products, fuseOptions), [products]);

  // Apply fuzzy search + filters
  const filtered = useMemo(() => {
    let result: Product[] = query.trim()
      ? fuse.search(query.trim()).map((r) => r.item)
      : [...products];

    if (sport) result = result.filter((p) => p.sports?.some((s) => s.toLowerCase() === sport.toLowerCase()));
    if (material) result = result.filter((p) => p.material?.toLowerCase() === material.toLowerCase());
    if (tag) result = result.filter((p) => p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()));
    if (featuredOnly) result = result.filter((p) => p.featured);

    return result;
  }, [products, fuse, query, sport, material, tag, featuredOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFilterCount = [sport, material, tag, featuredOnly ? "1" : ""].filter(Boolean).length;
  const hasFilters = activeFilterCount > 0 || query.trim();

  function clearAll() {
    setQuery("");
    setSport("");
    setMaterial("");
    setTag("");
    setFeaturedOnly(false);
    setPage(1);
    router.replace(pathname, { scroll: false });
  }

  function changePage(p: number) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      {/* Search + filter bar */}
      <div className="sticky top-[64px] z-20 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-0">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search by name, SKU, sport…"
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
            {query && (
              <button onClick={() => { setQuery(""); setPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={13} />
              </button>
            )}
          </div>

          {/* Filters button */}
          <button
            onClick={() => setFilterOpen((o) => !o)}
            className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              filterOpen || activeFilterCount > 0
                ? "text-white border-transparent"
                : "border-gray-300 text-gray-700 hover:border-gray-400"
            }`}
            style={filterOpen || activeFilterCount > 0 ? { background: "var(--navy)" } : {}}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-0.5 w-4 h-4 rounded-full bg-yellow-400 text-navy text-[10px] font-bold flex items-center justify-center"
                style={{ color: "var(--navy)" }}>
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Clear all */}
          {hasFilters && (
            <button onClick={clearAll} className="text-xs text-gray-400 hover:text-gray-600 whitespace-nowrap">
              Clear all
            </button>
          )}
        </div>

        {/* Filter panel */}
        {filterOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Sport */}
              {allSports.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sport</p>
                  <div className="flex flex-wrap gap-1.5">
                    <FilterChip label="All" active={!sport} onClick={() => { setSport(""); setPage(1); }} />
                    {allSports.map((s) => (
                      <FilterChip key={s} label={s} active={sport.toLowerCase() === s.toLowerCase()}
                        onClick={() => { setSport(sport.toLowerCase() === s.toLowerCase() ? "" : s); setPage(1); }} />
                    ))}
                  </div>
                </div>
              )}

              {/* Material */}
              {allMaterials.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Material</p>
                  <div className="flex flex-wrap gap-1.5">
                    <FilterChip label="All" active={!material} onClick={() => { setMaterial(""); setPage(1); }} />
                    {allMaterials.map((m) => (
                      <FilterChip key={m} label={m} active={material.toLowerCase() === m.toLowerCase()}
                        onClick={() => { setMaterial(material.toLowerCase() === m.toLowerCase() ? "" : m); setPage(1); }} />
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {allTags.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    <FilterChip label="All" active={!tag} onClick={() => { setTag(""); setPage(1); }} />
                    {allTags.map((t) => (
                      <FilterChip key={t} label={t} active={tag.toLowerCase() === t.toLowerCase()}
                        onClick={() => { setTag(tag.toLowerCase() === t.toLowerCase() ? "" : t); setPage(1); }} />
                    ))}
                  </div>
                </div>
              )}

              {/* Featured */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Show</p>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <div
                    onClick={() => { setFeaturedOnly((v) => !v); setPage(1); }}
                    className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${featuredOnly ? "" : "bg-gray-200"}`}
                    style={featuredOnly ? { background: "var(--gold)" } : {}}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${featuredOnly ? "translate-x-4" : "translate-x-0.5"}`} />
                  </div>
                  <span className="text-sm text-gray-600">Featured only</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Active filter chips */}
      {(sport || material || tag || featuredOnly) && (
        <div className="max-w-7xl mx-auto px-4 pt-4 flex flex-wrap gap-2">
          {sport && <ActiveChip label={`Sport: ${sport}`} onRemove={() => { setSport(""); setPage(1); }} />}
          {material && <ActiveChip label={`Material: ${material}`} onRemove={() => { setMaterial(""); setPage(1); }} />}
          {tag && <ActiveChip label={`Tag: ${tag}`} onRemove={() => { setTag(""); setPage(1); }} />}
          {featuredOnly && <ActiveChip label="Featured only" onRemove={() => { setFeaturedOnly(false); setPage(1); }} />}
        </div>
      )}

      {/* Results count */}
      <div className="max-w-7xl mx-auto px-4 pt-5 pb-2">
        <p className="text-sm text-gray-500">
          {filtered.length === products.length
            ? `${products.length} product${products.length !== 1 ? "s" : ""}`
            : `${filtered.length} of ${products.length} product${products.length !== 1 ? "s" : ""}`}
          {totalPages > 1 && ` — page ${safePage} of ${totalPages}`}
        </p>
      </div>

      {/* Product grid */}
      <div className="max-w-7xl mx-auto px-4 pb-10">
        {pageItems.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-gray-400 text-lg mb-2">No products found.</p>
            <button onClick={clearAll} className="text-sm font-semibold hover:underline" style={{ color: "var(--gold)" }}>
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {pageItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => changePage(safePage - 1)}
              disabled={safePage <= 1}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={15} /> Prev
            </button>

            <div className="flex items-center gap-1">
              {getPaginationPages(safePage, totalPages).map((p, i) =>
                p === "…" ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-gray-400 text-sm">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => changePage(p as number)}
                    className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
                      p === safePage
                        ? "text-white"
                        : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                    style={p === safePage ? { background: "var(--navy)" } : {}}
                  >
                    {p}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => changePage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors capitalize ${
        active ? "text-white border-transparent" : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
      }`}
      style={active ? { background: "var(--gold)" } : {}}
    >
      {label}
    </button>
  );
}

function ActiveChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 pl-3 pr-2 py-1 rounded-full text-xs font-medium text-white"
      style={{ background: "var(--navy)" }}>
      {label}
      <button onClick={onRemove} className="ml-0.5 hover:opacity-70 transition-opacity"><X size={11} /></button>
    </span>
  );
}

function getPaginationPages(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "…")[] = [1];
  if (current > 3) pages.push("…");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) pages.push(p);
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}
