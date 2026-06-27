"use client";
import { useEffect, useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale" | "fade";
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      el.classList.add("reveal-visible");
      return;
    }

    const reveal = () => {
      if (delay > 0) el.style.transitionDelay = `${delay}ms`;
      el.classList.add("reveal-visible");
    };

    // Si ya es visible en viewport al montar, revelar de inmediato
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      return;
    }

    // Fallback: revelar después de 2s independientemente (evita elementos permanentemente invisibles)
    const fallbackId = setTimeout(reveal, 2000);

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          clearTimeout(fallbackId);
          reveal();
          obs.unobserve(el);
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 100px 0px" }
    );
    obs.observe(el);
    return () => {
      clearTimeout(fallbackId);
      obs.disconnect();
    };
  }, [delay]);

  const directionClass = {
    up: "reveal-hidden",
    down: "reveal-hidden-down",
    left: "reveal-hidden-left",
    right: "reveal-hidden-right",
    scale: "reveal-hidden-scale",
    fade: "reveal-hidden-fade",
  }[direction];

  return (
    <div ref={ref} className={`${directionClass} ${className}`}>
      {children}
    </div>
  );
}
