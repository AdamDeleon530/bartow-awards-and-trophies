"use client";

import { useEffect } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const TOUR_KEY = "bartow-catalog-tour-v1";

export default function CatalogTour() {
  useEffect(() => {
    if (localStorage.getItem(TOUR_KEY)) return;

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
                "Scroll through and find what you're looking for. When you're ready, contact us to place your order — we'll take care of the rest.",
              side: "top" as const,
              align: "center" as const,
            },
          },
        ];

    const timer = setTimeout(() => {
      const d = driver({
        showProgress: true,
        progressText: "{{current}} of {{total}}",
        nextBtnText: "Next →",
        prevBtnText: "← Back",
        doneBtnText: "Got it!",
        onDestroyed: () => localStorage.setItem(TOUR_KEY, "1"),
        steps,
      });
      d.drive();
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
