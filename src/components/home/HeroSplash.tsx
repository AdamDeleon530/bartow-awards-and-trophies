"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const LOGO_SRC =
  "https://bartowawards.com/wp-content/uploads/2026/06/Untitled-June-24-2026-at-18.27.18.png";

export default function HeroSplash() {
  const [phase, setPhase] = useState<"hold" | "exit" | "done">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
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
