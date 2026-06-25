"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import Image from "next/image";

const LOGO_SRC =
  "https://bartowawards.com/wp-content/uploads/2026/06/Untitled-June-24-2026-at-18.27.18.png";
const SESSION_KEY = "bartow-splash-shown";

export default function HeroSplash() {
  const [phase, setPhase] = useState<"hold" | "exit" | "done">("hold");

  // Runs before paint — if the session already saw the splash, dismiss instantly
  // so it never flickers on internal navigation back to the home page.
  useLayoutEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setPhase("done");
    }
  }, []);

  // Runs after paint — only fires the animation on a genuine first load.
  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    const t1 = setTimeout(() => setPhase("exit"), 1100);
    const t2 = setTimeout(() => setPhase("done"), 1950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  const exiting = phase === "exit";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "var(--navy)",
        transform: exiting ? "translateY(-100%)" : "translateY(0)",
        transition: exiting
          ? "transform 850ms cubic-bezier(0.4, 0, 0.2, 1)"
          : "none",
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {/* diagonal pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10">
        <Image
          src={LOGO_SRC}
          alt="Bartow Awards & Gifts"
          width={300}
          height={300}
          className="object-contain w-64 md:w-80"
          priority
        />
      </div>
    </div>
  );
}
