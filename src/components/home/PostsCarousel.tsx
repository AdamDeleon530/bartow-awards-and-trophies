"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface FeedItem {
  id: string;
  date: string;
  body: string;
  imageUrl?: string;
  linkUrl?: string;
}

function useVisibleCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCount(1);
      else if (window.innerWidth < 1024) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

const variants = {
  enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
};

export default function PostsCarousel({ items }: { items: FeedItem[] }) {
  const visibleCount = useVisibleCount();
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalPages = Math.ceil(items.length / visibleCount);
  const safePage = Math.min(page, Math.max(0, totalPages - 1));

  if (items.length === 0) return null;

  const go = (next: number) => {
    setDirection(next > safePage ? 1 : -1);
    setPage(next);
  };

  const slice = items.slice(
    safePage * visibleCount,
    safePage * visibleCount + visibleCount,
  );

  return (
    <section className="py-14 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header + arrows */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Updates</h2>
            <div className="divider-gold mt-2 w-20" />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => go(page - 1)}
              disabled={safePage === 0}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-amber-500 hover:text-amber-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(page + 1)}
              disabled={safePage >= totalPages - 1}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-amber-500 hover:text-amber-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Sliding track — padding gives shadow room; negative margin cancels the visual shift */}
        <div
          className="relative overflow-hidden"
          style={{ padding: "20px 20px 48px", margin: "-20px -20px 0" }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={safePage}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid gap-5"
              style={{
                gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))`,
              }}
            >
              {slice.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-gray-100 overflow-hidden bg-white card-hover"
                >
                  {item.imageUrl && (
                    <div className="aspect-video overflow-hidden bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-col flex-1 p-6">
                    <span
                      className="text-xs font-semibold mb-3"
                      style={{ color: "var(--gold)" }}
                    >
                      {formatDate(item.date)}
                    </span>
                    <p className="text-gray-700 text-sm leading-relaxed flex-1">
                      {item.body}
                    </p>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 text-xs font-semibold hover:underline"
                        style={{ color: "var(--gold)" }}
                      >
                        View post →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="h-2 rounded-full transition-all"
                style={{
                  background: i === safePage ? "var(--gold)" : "var(--border)",
                  width: i === page ? "24px" : "8px",
                }}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
