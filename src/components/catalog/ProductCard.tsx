"use client";

import Link from "next/link";
import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { useQuote } from "@/contexts/QuoteContext";
import { Product } from "@/lib/types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem, hasItem } = useQuote();
  const added = hasItem(product.id);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover group flex flex-col">
      <Link href={`/product/${product.id}`} className="relative block overflow-hidden bg-gray-100 aspect-[4/3]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full text-white"
            style={{ background: "var(--gold)" }}>
            Featured
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-mono text-gray-400 mb-1">{product.id}</p>
        <Link href={`/product/${product.id}`} className="block">
          <h3 className="font-semibold text-gray-800 text-sm leading-snug group-hover:text-amber-700 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 flex-1">{product.description}</p>

        {product.sizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {product.sizes.slice(0, 3).map((s) => (
              <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{s}</span>
            ))}
            {product.sizes.length > 3 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">+{product.sizes.length - 3}</span>
            )}
          </div>
        )}

        <button
          onClick={() => addItem(product)}
          className={`mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all ${
            added
              ? "bg-green-50 text-green-700 border border-green-200"
              : "text-white hover:opacity-90"
          }`}
          style={added ? {} : { background: "var(--navy)" }}
        >
          {added ? (
            <><Check size={13} /> Added to Quote</>
          ) : (
            <><Plus size={13} /> Add to Quote</>
          )}
        </button>
      </div>
    </div>
  );
}
