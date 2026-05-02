"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Minus, Plus, ClipboardList } from "lucide-react";
import { useQuote } from "@/contexts/QuoteContext";

export default function QuoteCart() {
  const { items, isOpen, toggleCart, removeItem, updateQty, totalItems } = useQuote();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleCart(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [toggleCart]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
        onClick={() => toggleCart(false)}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col"
        style={{ animation: "slideIn 0.22s ease" }}
      >
        <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity:0 } to { transform: translateX(0); opacity:1 } }`}</style>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100" style={{ background: "var(--navy)" }}>
          <div className="flex items-center gap-2 text-white">
            <ClipboardList size={18} />
            <span className="font-semibold">Quote List ({totalItems})</span>
          </div>
          <button onClick={() => toggleCart(false)} className="text-white/70 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <ClipboardList size={48} className="text-gray-200 mb-4" />
              <p className="font-semibold text-gray-500 mb-1">Your quote list is empty</p>
              <p className="text-sm text-gray-400">Browse the catalog and add items you&apos;re interested in.</p>
              <Link
                href="/catalog"
                onClick={() => toggleCart(false)}
                className="mt-5 px-5 py-2 text-sm font-semibold text-white rounded-full transition-colors"
                style={{ background: "var(--navy)" }}
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 leading-tight truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5 font-mono">{item.product.id}</p>
                  {/* Quantity */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="flex-shrink-0 text-gray-300 hover:text-red-400 transition-colors self-start mt-0.5"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer CTA */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 space-y-2">
            <Link
              href="/quote"
              onClick={() => toggleCart(false)}
              className="block w-full text-center py-3 rounded-full font-semibold text-white text-sm transition-colors"
              style={{ background: "var(--navy)" }}
            >
              Request a Quote →
            </Link>
            <p className="text-xs text-center text-gray-400">
              We&apos;ll contact you with pricing and availability.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
