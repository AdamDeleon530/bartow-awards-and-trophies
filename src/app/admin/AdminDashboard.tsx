"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { business } from "@/config/business";
import {
  RefreshCw, Download, LogOut, Search, Filter,
  CheckCircle, AlertCircle, Loader2, Package, Tag
} from "lucide-react";
import type { Product } from "@/lib/types";
import { categories } from "@/data/categories";

type ScrapeStatus = "idle" | "running" | "done" | "error";

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [scrapeStatus, setScrapeStatus] = useState<Record<string, ScrapeStatus>>({
    "sport-catalog": "idle",
    "premier-sport": "idle",
  });
  const [scrapeResult, setScrapeResult] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (categoryFilter) params.set("category", categoryFilter);
    if (search) params.set("search", search);
    try {
      const res = await fetch(`/api/admin/products?${params}`);
      if (res.status === 401) { router.push("/admin/login"); return; }
      const data = await res.json();
      setProducts(data.products ?? []);
      setTotal(data.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, search, router]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  async function handleScrape(supplier: string) {
    setScrapeStatus((s) => ({ ...s, [supplier]: "running" }));
    setScrapeResult(null);
    try {
      const res = await fetch("/api/admin/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ supplier }),
      });
      const data = await res.json();
      if (res.ok) {
        setScrapeStatus((s) => ({ ...s, [supplier]: "done" }));
        setScrapeResult(data.results ?? null);
      } else {
        setScrapeStatus((s) => ({ ...s, [supplier]: "error" }));
      }
    } catch {
      setScrapeStatus((s) => ({ ...s, [supplier]: "error" }));
    }
  }

  async function handleScrapeAll() {
    setScrapeStatus({ "sport-catalog": "running", "premier-sport": "running" });
    setScrapeResult(null);
    try {
      const res = await fetch("/api/admin/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ supplier: "all" }),
      });
      const data = await res.json();
      if (res.ok) {
        setScrapeStatus({ "sport-catalog": "done", "premier-sport": "done" });
        setScrapeResult(data.results ?? null);
      } else {
        setScrapeStatus({ "sport-catalog": "error", "premier-sport": "error" });
      }
    } catch {
      setScrapeStatus({ "sport-catalog": "error", "premier-sport": "error" });
    }
  }

  function handleExportJSON() {
    const json = JSON.stringify(products, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `products-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  function ScrapeIcon({ status }: { status: ScrapeStatus }) {
    if (status === "running") return <Loader2 size={14} className="animate-spin" />;
    if (status === "done") return <CheckCircle size={14} className="text-green-600" />;
    if (status === "error") return <AlertCircle size={14} className="text-red-500" />;
    return <RefreshCw size={14} />;
  }

  const supplierButtons: { key: string; label: string }[] = [
    { key: "sport-catalog", label: "sport-catalog.com" },
    { key: "premier-sport", label: "premiersportawards.com" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Admin — Catalog Manager</h1>
            <p className="text-xs text-gray-500">{business.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download size={13} /> Export JSON
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
            >
              <LogOut size={13} /> Log Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Scrape section */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <RefreshCw size={16} style={{ color: "var(--gold)" }} />
            Scrape Supplier Catalogs
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Fetch the latest product listings from supplier sites. Results are shown below for review —
            you&apos;ll need to update <code className="bg-gray-100 px-1 rounded text-xs">src/data/products.ts</code> with
            any new items and redeploy.
          </p>
          <div className="flex flex-wrap gap-2">
            {supplierButtons.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleScrape(key)}
                disabled={scrapeStatus[key] === "running"}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition-colors disabled:opacity-60"
                style={{
                  borderColor: "var(--navy)",
                  color: "var(--navy)",
                }}
              >
                <ScrapeIcon status={scrapeStatus[key]} />
                Scrape {label}
              </button>
            ))}
            <button
              onClick={handleScrapeAll}
              disabled={Object.values(scrapeStatus).some((s) => s === "running")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ background: "var(--navy)" }}
            >
              <RefreshCw size={14} /> Scrape All Suppliers
            </button>
          </div>

          {scrapeResult && (
            <div className="mt-4 bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1">
                <CheckCircle size={12} className="text-green-600" /> Scrape Results
              </p>
              {Object.entries(scrapeResult).map(([src, data]) => {
                const d = data as { scraped: number; sample: string[] };
                return (
                  <div key={src} className="mb-3">
                    <p className="text-xs font-medium text-gray-700 mb-1">{src} — {d.scraped} pages scraped</p>
                    {d.sample.length > 0 ? (
                      <ul className="text-xs text-gray-600 space-y-0.5 pl-3">
                        {d.sample.map((s, i) => <li key={i} className="list-disc">{s}</li>)}
                      </ul>
                    ) : (
                      <p className="text-xs text-gray-400 italic">No product names extracted (site may require JavaScript or block crawlers).</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Package size={16} style={{ color: "var(--gold)" }} />
            Products
            <span className="ml-auto text-xs text-gray-400 font-normal">
              {loading ? "Loading…" : `${total} product${total !== 1 ? "s" : ""}`}
            </span>
          </h2>

          <div className="flex flex-wrap gap-3 mb-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, SKU, description…"
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="pl-8 pr-6 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 appearance-none bg-white"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Products table */}
          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">SKU</th>
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">Name</th>
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">Category</th>
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">Tags</th>
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">Source</th>
                  <th className="px-4 py-2.5 font-semibold text-gray-600 text-xs uppercase tracking-wide">Featured</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-400 text-sm">
                      <Loader2 size={18} className="animate-spin inline-block mr-2" />Loading…
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-400 text-sm">No products found.</td>
                  </tr>
                ) : (
                  products.map((p) => {
                    const cat = categories.find((c) => c.id === p.categoryId);
                    return (
                      <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{p.sku}</td>
                        <td className="px-4 py-2.5 font-medium text-gray-800">{p.name}</td>
                        <td className="px-4 py-2.5 text-gray-600">{cat?.name ?? p.categoryId}</td>
                        <td className="px-4 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {p.tags.slice(0, 3).map((t) => (
                              <span key={t} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs bg-gray-100 text-gray-600">
                                <Tag size={10} />{t}
                              </span>
                            ))}
                            {p.tags.length > 3 && (
                              <span className="text-xs text-gray-400">+{p.tags.length - 3}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-2.5 text-xs text-gray-400">{p.source ?? "—"}</td>
                        <td className="px-4 py-2.5">
                          {p.featured ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700">
                              <CheckCircle size={10} /> Yes
                            </span>
                          ) : (
                            <span className="text-xs text-gray-300">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
