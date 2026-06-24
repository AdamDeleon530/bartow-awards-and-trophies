"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "left" | "right";
}

const INITIAL: Record<string, string> = {
  bottom: "translateY(36px)",
  left: "translateX(-36px)",
  right: "translateX(36px)",
};

export default function ScrollReveal({
  children,
  delay = 0,
  className = "",
  from = "bottom",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0)" : INITIAL[from],
        transition: visible
          ? `opacity 600ms ease ${delay}ms, transform 650ms cubic-bezier(0.4,0,0.2,1) ${delay}ms`
          : "none",
      }}
    >
      {children}
    </div>
  );
}
