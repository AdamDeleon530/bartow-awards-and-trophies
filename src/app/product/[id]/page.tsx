import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { business } from "@/config/business";
import AddToQuoteButton from "@/components/catalog/AddToQuoteButton";
import ProductCard from "@/components/catalog/ProductCard";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return {};
  return {
    title: `${product.name} (${product.id}) | ${business.name}`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.categoryId);
  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-800 transition-colors">Home</Link>
          {" / "}
          <Link href="/catalog" className="hover:text-gray-800 transition-colors">Catalog</Link>
          {category && (
            <>
              {" / "}
              <Link href={`/catalog/${category.slug}`} className="hover:text-gray-800 transition-colors">{category.name}</Link>
            </>
          )}
          {" / "}
          <span className="text-gray-800 font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">

          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-md">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
              priority
            />
            {product.featured && (
              <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full text-white"
                style={{ background: "var(--gold)" }}>
                Featured
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-1 flex items-center gap-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500">{product.id}</span>
              {category && (
                <Link href={`/catalog/${category.slug}`}
                  className="text-xs font-medium px-2 py-0.5 rounded text-white"
                  style={{ background: "var(--navy)" }}>
                  {category.icon} {category.name}
                </Link>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">{product.name}</h1>

            <p className="text-gray-600 leading-relaxed mb-5">{product.description}</p>

            {product.details && (
              <p className="text-gray-500 text-sm leading-relaxed mb-5 bg-amber-50 border border-amber-100 rounded-xl p-4">
                {product.details}
              </p>
            )}

            {/* Specs */}
            <div className="space-y-3 mb-6">
              {product.material && (
                <div className="flex gap-2">
                  <span className="text-sm font-semibold text-gray-600 w-20 flex-shrink-0">Material:</span>
                  <span className="text-sm text-gray-700">{product.material}</span>
                </div>
              )}
              {product.sizes && product.sizes.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-gray-600 w-20 flex-shrink-0">Sizes:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              )}
              {product.colors && product.colors.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-gray-600 w-20 flex-shrink-0">Colors:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.colors.map((c) => (
                      <span key={c} className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-600">{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "var(--gold-pale)", color: "var(--gold)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Add to quote */}
            <div className="space-y-3">
              <AddToQuoteButton product={product} />
              <p className="text-xs text-gray-400 text-center">
                No online ordering — add to your list, then send us a quote request.
              </p>
            </div>

            {/* Contact box */}
            <div className="mt-6 p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start gap-3">
              <Phone size={16} className="flex-shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
              <div>
                <p className="text-sm font-semibold text-gray-700">Questions about this product?</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Call <a href={business.phone.href} className="underline">{business.phone.display}</a> or{" "}
                  <a href={business.email.href} className="underline">email us</a>.
                  We're happy to help with custom engraving, sizes, and bulk orders.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              More {category?.name ?? "Products"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
