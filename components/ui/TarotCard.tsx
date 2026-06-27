"use client";
import { useState, useEffect, useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  rotation?: number;
  delay?: number;
  label?: string;
}

function CardBack({ label }: { label?: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center bg-black"
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
    >
      {/* Bordes */}
      <div className="absolute inset-2 border border-white/30" />
      <div className="absolute inset-[10px] border border-white/10" />

      {/* Patrón de fondo */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden="true">
        <defs>
          <pattern id="tarot-diamond" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tarot-diamond)" />
      </svg>

      {/* Esquinas */}
      {["top-3 left-3", "top-3 right-3 rotate-90", "bottom-3 right-3 rotate-180", "bottom-3 left-3 -rotate-90"].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-5 h-5 opacity-40`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M1 10 L10 1 M1 1 L10 1 L1 10" stroke="white" strokeWidth="0.8"/>
        </svg>
      ))}

      {/* Contenido central */}
      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        {/* Estrella */}
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M24 4 L26 22 L44 24 L26 26 L24 44 L22 26 L4 24 L22 22 Z"
            fill="white" fillOpacity="0.75" />
          <path d="M24 12 L25.2 22 L34 24 L25.2 26 L24 36 L22.8 26 L14 24 L22.8 22 Z"
            fill="white" fillOpacity="0.2" />
        </svg>

        {label && (
          <p className="font-display text-[0.8rem] tracking-[0.45em] text-white/85 uppercase">
            {label}
          </p>
        )}

        <div className="w-8 h-px bg-white/25" />

        <p className="font-display text-[0.7rem] tracking-[0.3em] text-white/55"
          style={{ textTransform: "none", fontStyle: "italic" }}>
          Toca para revelar
        </p>
      </div>
    </div>
  );
}

export default function TarotCard({ children, rotation = 0, delay = 0, label }: Props) {
  const [flipped, setFlipped] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setFlipped(true);
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const show = () => setTimeout(() => setVisible(true), delay);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) { show(); return; }

    const fallbackId = setTimeout(show, 2500);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { clearTimeout(fallbackId); show(); obs.unobserve(el); }
      },
      { threshold: 0.02, rootMargin: "0px 0px 100px 0px" }
    );
    obs.observe(el);
    return () => { clearTimeout(fallbackId); obs.disconnect(); };
  }, [delay]);

  return (
    <div ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: `translateY(${visible ? 0 : 40}px) rotate(${visible ? rotation : rotation - 8}deg)`,
        transition: visible
          ? `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`
          : "none",
        perspective: "1200px",
      }}
    >
      <div
        onClick={() => !reducedMotion && setFlipped(true)}
        style={{
          position: "relative",
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: flipped ? "transform 0.85s cubic-bezier(0.16,1,0.3,1)" : "transform 0.3s ease",
          cursor: flipped ? "default" : "pointer",
          minHeight: "380px",
        }}
        role={flipped ? undefined : "button"}
        aria-label={flipped ? undefined : `Revelar carta: ${label ?? "información"}`}
        tabIndex={flipped ? -1 : 0}
        onKeyDown={(e) => { if (!flipped && (e.key === "Enter" || e.key === " ")) setFlipped(true); }}
      >
        {/* REVERSO */}
        <CardBack label={label} />

        {/* FRENTE */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
