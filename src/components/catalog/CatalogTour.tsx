"use client";

import { useEffect, useState } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const TOUR_KEY = "bartow-catalog-tour-v1";

function runTour(onDone: () => void) {
  const isMobile = window.innerWidth < 640;

  const steps = isMobile
    ? [
        {
          element: "#catalog-dropdown",
          popover: {
            title: "Pick a Supplier",
            description:
              "Tap this dropdown to switch between our different supplier catalogs — each one has hundreds of products.",
            side: "bottom" as const,
            align: "center" as const,
          },
        },
        {
          popover: {
            title: "See Something You Like?",
            description:
              "Browse below and when you find something, give us a call or send a message and we'll handle the rest.",
          },
        },
      ]
    : [
        {
          element: "#catalog-tabs",
          popover: {
            title: "Browse by Supplier",
            description:
              "Each tab opens a different supplier catalog. Click any tab to switch between hundreds of trophies, plaques, awards, and more.",
            side: "bottom" as const,
            align: "start" as const,
          },
        },
        {
          element: "#catalog-content",
          popover: {
            title: "Shop the Catalog",
            description:
              "Scroll through and find what you're looking for. When you're ready, contact us to place your order.",
            side: "top" as const,
            align: "center" as const,
          },
        },
      ];

  const d = driver({
    showProgress: true,
    progressText: "{{current}} of {{total}}",
    nextBtnText: "Next →",
    prevBtnText: "← Back",
    doneBtnText: "Got it!",
    onDestroyed: onDone,
    steps,
  });
  d.drive();
}

export default function CatalogTour() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(TOUR_KEY)) {
      const t = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  function dismiss() {
    localStorage.setItem(TOUR_KEY, "1");
    setVisible(false);
  }

  function startTour() {
    setVisible(false);
    setTimeout(() => runTour(dismiss), 200);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 w-72 rounded-2xl shadow-2xl overflow-hidden"
      style={{ background: "var(--navy)", border: "1px solid rgba(200,151,30,0.3)" }}
    >
      {/* gold top bar */}
      <div className="h-1" style={{ background: "var(--gold)" }} />

      <div className="px-5 py-4">
        <p className="text-white font-semibold text-sm mb-1">
          First time here?
        </p>
        <p className="text-white/60 text-xs leading-relaxed mb-4">
          We can give you a quick walkthrough of how to find the different
          supplier catalogs.
        </p>

        <div className="flex gap-2">
          <button
            onClick={startTour}
            className="flex-1 py-2 rounded-full text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "var(--gold)" }}
          >
            Show me around
          </button>
          <button
            onClick={dismiss}
            className="flex-1 py-2 rounded-full text-xs font-semibold border transition-colors hover:bg-white/10"
            style={{ color: "rgba(255,255,255,0.6)", borderColor: "rgba(255,255,255,0.2)" }}
          >
            I know my way
          </button>
        </div>
      </div>
    </div>
  );
}
