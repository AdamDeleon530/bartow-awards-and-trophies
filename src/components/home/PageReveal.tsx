"use client";

import { useState, useEffect, type ReactNode } from "react";

export default function PageReveal({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    // start rising just before the overlay begins its slide-up (1100ms)
    const t = setTimeout(() => setReady(true), 950);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        opacity: ready ? 1 : 0,
        transform: ready ? "translateY(0)" : "translateY(70px)",
        transition: ready
          ? "opacity 750ms ease, transform 750ms cubic-bezier(0.4, 0, 0.2, 1)"
          : "none",
      }}
    >
      {children}
    </div>
  );
}
