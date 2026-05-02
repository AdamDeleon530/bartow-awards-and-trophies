import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryCard from "@/components/catalog/CategoryCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata = {
  title: "Product Catalog | Bartow Awards & Trophies",
  description: "Browse all categories of custom awards, trophies, plaques, medals, name badges, and more.",
};

export default function CatalogPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-white">Product Catalog</h1>
          <p className="text-white/60 mt-2">Choose a category to explore our full range of products.</p>
        </div>
      </div>

      {/* Categories grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoriesWithCounts.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Quick CTA */}
      <div className="bg-white border-t border-gray-100 py-10 px-4 text-center">
        <p className="text-gray-600 mb-4">
          Not sure what you need? <Link href="/contact" className="font-semibold hover:underline" style={{ color: "var(--gold)" }}>Contact us</Link> and we&apos;ll help you find the perfect award.
        </p>
        <Link href="/quote" className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2 rounded-full text-white transition-colors hover:opacity-90" style={{ background: "var(--navy)" }}>
          View My Quote List <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
