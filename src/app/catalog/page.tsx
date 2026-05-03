import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Suspense } from "react";
import CategoryCard from "@/components/catalog/CategoryCard";
import GlobalSearch from "@/components/catalog/GlobalSearch";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata = {
  title: "Product Catalog | Bartow Awards & Trophies",
  description: "Browse all categories of custom awards, trophies, plaques, medals, name badges, and more.",
};

interface Props {
  searchParams: Promise<{ search?: string }>;
}

const allSports = Array.from(new Set(products.flatMap((p) => p.sports ?? []).filter(Boolean))).sort();
const allMaterials = Array.from(new Set(products.map((p) => p.material).filter((m): m is string => Boolean(m)))).sort();
const allTags = Array.from(new Set(products.flatMap((p) => p.tags).filter(Boolean))).sort();

export default async function CatalogPage({ searchParams }: Props) {
  const { search } = await searchParams;
  const isSearching = Boolean(search?.trim());

  const categoriesWithCounts = categories.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.categoryId === cat.id).length,
  }));

  return (
    <div>
      {/* Page header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            {" / "}
            <span className="text-white/80">Catalog</span>
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Product Catalog</h1>
          <p className="text-white/60 mb-6 text-sm">
            {isSearching ? `Search results for "${search}"` : "Search across all products or browse by category."}
          </p>

          {/* Global search box */}
          <Suspense>
            <GlobalSearch products={products} />
          </Suspense>
        </div>
      </div>

      {isSearching ? (
        /* Full-catalog search results with pagination + filters */
        <Suspense fallback={<div className="py-20 text-center text-gray-400">Loading…</div>}>
          <CatalogBrowser
            products={products}
            allSports={allSports}
            allMaterials={allMaterials}
            allTags={allTags}
          />
        </Suspense>
      ) : (
        <>
          {/* Categories grid */}
          <section className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {categoriesWithCounts.map((cat) => (
                <CategoryCard key={cat.id} category={cat} />
              ))}
            </div>
          </section>

          {/* Supplier Catalogs */}
          <section className="border-t border-gray-100 py-12 px-4" style={{ background: "var(--gold-pale)" }}>
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Browse Full Supplier Catalogs</h2>
                <div className="divider-gold mx-auto mt-3 w-24" />
                <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">
                  See something you like? Browse our suppliers&apos; complete catalogs, then contact us to place an order — we handle everything from ordering to engraving.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: "All Star Sports Awards",
                    url: "https://www.sport-catalog.com",
                    description: "Trophies, medals, ribbons, plaques, and more. Full sports award catalog.",
                    categories: ["Trophies", "Medals", "Ribbons", "Plaques"],
                    color: "#1a3a6b",
                  },
                  {
                    name: "Premier Sport Awards",
                    url: "https://www.premiersportawards.com",
                    description: "Premium trophies, medals, cups, and chenille pins for all sports.",
                    categories: ["Trophies", "Medals", "Cups", "Pins"],
                    color: "#8b0000",
                  },
                  {
                    name: "Airflyte Awards",
                    url: "https://www.airflyte.com",
                    description: "Crystal, glass, and acrylic recognition awards for corporate and achievement.",
                    categories: ["Crystal", "Acrylic", "Glass", "Corporate"],
                    color: "#1a5276",
                  },
                  {
                    name: "awardscat.com",
                    url: "https://stars.awardscat.com",
                    description: "Name badges, rubber stamps, keepsake gifts, leatherette items, and more.",
                    categories: ["Badges", "Stamps", "Gifts", "Clocks"],
                    color: "#2e4057",
                  },
                ].map((supplier) => (
                  <a
                    key={supplier.name}
                    href={supplier.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-3 card-hover hover:border-amber-200 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                        style={{ background: supplier.color }}
                      >
                        {supplier.name[0]}
                      </div>
                      <ExternalLink size={14} className="text-gray-300 group-hover:text-amber-500 transition-colors mt-1 flex-shrink-0" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm leading-snug">{supplier.name}</p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{supplier.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-auto">
                      {supplier.categories.map((c) => (
                        <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{c}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
              <p className="text-center text-xs text-gray-400 mt-5">
                Found something? <Link href="/contact" className="font-semibold hover:underline" style={{ color: "var(--gold)" }}>Contact us</Link> with the product name or SKU and we&apos;ll get you a quote.
              </p>
            </div>
          </section>

          {/* Quick CTA */}
          <div className="bg-white border-t border-gray-100 py-10 px-4 text-center">
            <p className="text-gray-600 mb-4">
              Not sure what you need?{" "}
              <Link href="/contact" className="font-semibold hover:underline" style={{ color: "var(--gold)" }}>
                Contact us
              </Link>{" "}
              and we&apos;ll help you find the perfect award.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2 rounded-full text-white transition-colors hover:opacity-90"
              style={{ background: "var(--navy)" }}
            >
              View My Quote List <ArrowRight size={14} />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
