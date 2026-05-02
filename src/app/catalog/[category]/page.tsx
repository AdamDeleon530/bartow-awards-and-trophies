import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/catalog/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ search?: string; sport?: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category: slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} | Bartow Awards & Trophies`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category: slug } = await params;
  const { search, sport } = await searchParams;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  let catProducts = products.filter((p) => p.categoryId === cat.id);

  // Collect all sports available in this category for filter chips
  const allSports = Array.from(
    new Set(
      catProducts
        .flatMap((p) => p.sports ?? [])
        .filter(Boolean)
        .map((s) => s.toLowerCase())
    )
  ).sort();

  if (sport) {
    catProducts = catProducts.filter((p) =>
      p.sports?.some((s) => s.toLowerCase() === sport.toLowerCase())
    );
  }

  if (search) {
    const q = search.toLowerCase();
    catProducts = catProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.sports?.some((s) => s.toLowerCase().includes(q))
    );
  }

  const otherCategories = categories.filter((c) => c.id !== cat.id).slice(0, 4);

  // Build URL helper for sport filter links
  function sportHref(s: string | null) {
    const params = new URLSearchParams();
    if (s) params.set("sport", s);
    if (search) params.set("search", search);
    const qs = params.toString();
    return `/catalog/${slug}${qs ? `?${qs}` : ""}`;
  }

  return (
    <div>
      {/* Page header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            {" / "}
            <Link href="/catalog" className="hover:text-white/80 transition-colors">Catalog</Link>
            {" / "}
            <span className="text-white/80">{cat.name}</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{cat.icon}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">{cat.name}</h1>
              <p className="text-white/60 mt-1 text-sm">{cat.description}</p>
            </div>
          </div>
          <p className="text-white/40 text-xs mt-3">
            {catProducts.length} product{catProducts.length !== 1 ? "s" : ""}
            {sport ? ` — filtered by ${sport}` : ""}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Sport filter chips */}
        {allSports.length > 0 && (
          <div className="mb-8">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Filter by Sport</p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={sportHref(null)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  !sport
                    ? "text-white border-transparent"
                    : "border-gray-300 text-gray-600 hover:border-gray-400"
                }`}
                style={!sport ? { background: "var(--navy)" } : {}}
              >
                All
              </Link>
              {allSports.map((s) => (
                <Link
                  key={s}
                  href={sportHref(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors capitalize ${
                    sport?.toLowerCase() === s
                      ? "text-white border-transparent"
                      : "border-gray-300 text-gray-600 hover:border-amber-300 hover:bg-amber-50"
                  }`}
                  style={sport?.toLowerCase() === s ? { background: "var(--gold)" } : {}}
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        )}

        {catProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">
              No products found{sport ? ` for "${sport}"` : ""}{search ? ` matching "${search}"` : ""}.
            </p>
            <Link href={`/catalog/${slug}`} className="text-sm font-semibold hover:underline" style={{ color: "var(--gold)" }}>
              ← Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {catProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Other categories */}
        {otherCategories.length > 0 && (
          <div className="mt-16 pt-10 border-t border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-5">Explore More Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {otherCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/catalog/${c.slug}`}
                  className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-gray-100 hover:border-amber-200 hover:bg-amber-50 transition-colors card-hover"
                >
                  <span className="text-xl">{c.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{c.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/catalog" className="inline-flex items-center gap-1 text-sm font-semibold hover:underline" style={{ color: "var(--gold)" }}>
                View all categories <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
