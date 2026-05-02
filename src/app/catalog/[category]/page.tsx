import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/catalog/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ search?: string }>;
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
  const { search } = await searchParams;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  let catProducts = products.filter((p) => p.categoryId === cat.id);
  if (search) {
    const q = search.toLowerCase();
    catProducts = catProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const otherCategories = categories.filter((c) => c.id !== cat.id).slice(0, 4);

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
          <p className="text-white/40 text-xs mt-3">{catProducts.length} product{catProducts.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {catProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">No products found{search ? ` for "${search}"` : ""}.</p>
            <Link href="/catalog" className="text-sm font-semibold hover:underline" style={{ color: "var(--gold)" }}>
              ← Back to all categories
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
