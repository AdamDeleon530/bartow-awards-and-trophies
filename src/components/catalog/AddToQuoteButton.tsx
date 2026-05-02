"use client";

import { Check, Plus, ClipboardList } from "lucide-react";
import Link from "next/link";
import { useQuote } from "@/contexts/QuoteContext";
import { Product } from "@/lib/types";

export default function AddToQuoteButton({ product }: { product: Product }) {
  const { addItem, hasItem, toggleCart } = useQuote();
  const added = hasItem(product.id);

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <button
        onClick={() => addItem(product)}
        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all ${
          added
            ? "bg-green-50 text-green-700 border-2 border-green-300"
            : "text-white hover:opacity-90"
        }`}
        style={added ? {} : { background: "var(--navy)" }}
      >
        {added ? <><Check size={16} /> Added to Quote</> : <><Plus size={16} /> Add to Quote List</>}
      </button>
      {added && (
        <button
          onClick={() => toggleCart(true)}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-full font-semibold text-sm border-2 transition-colors hover:text-white"
          style={{ borderColor: "var(--navy)", color: "var(--navy)" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--navy)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          <ClipboardList size={16} /> View List
        </button>
      )}
    </div>
  );
}
