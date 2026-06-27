"use client";
import { useState, useEffect, useRef } from "react";
import Starfield from "@/components/illustrations/Starfield";

const WEDDING_DATE = new Date("2026-10-10T17:00:00+02:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 min-w-0">
      <span
        className="font-display tabular-nums text-white leading-none"
        style={{
          fontWeight: 300,
          letterSpacing: "0.02em",
          fontSize: "clamp(3rem, 10vw, 6rem)",
        }}
        suppressHydrationWarning
      >
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-display text-[0.9rem] tracking-[0.3em] text-white/80 uppercase"
        style={{ fontWeight: 500 }}>
        {label}
      </span>
    </div>
  );
}

function Dot() {
  return (
    <span
      className="font-display text-white/18 pb-8 flex-shrink-0 select-none"
      style={{ fontWeight: 300, fontSize: "clamp(2rem, 6vw, 4rem)" }}
      aria-hidden="true"
    >
      ·
    </span>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      el.querySelectorAll<HTMLElement>(".count-reveal").forEach((node) => {
        node.style.opacity = "1";
        node.style.transform = "none";
      });
      return;
    }

    const revealAll = () => {
      el.querySelectorAll<HTMLElement>(".count-reveal").forEach((node, i) => {
        node.style.transitionDelay = `${i * 70}ms`;
        node.classList.add("reveal-visible");
      });
    };

    // Si ya está en viewport al montar
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      revealAll();
      return;
    }

    const fallbackId = setTimeout(revealAll, 2000);

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          clearTimeout(fallbackId);
          revealAll();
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
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 px-6 overflow-hidden">
      <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-45" />
      <div className="absolute inset-0 pointer-events-none z-0"
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.5) 100%)" }} />

      <div className="relative z-10 max-w-2xl mx-auto text-center">

        {/* Cabecera integrada */}
        <div className="count-reveal reveal-hidden mb-10">
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/18" />
            <p className="font-display text-[0.9rem] tracking-[0.45em] text-white"
              style={{ fontWeight: 500 }}>Faltan</p>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/18" />
          </div>
        </div>

        <div className="count-reveal reveal-hidden flex items-end justify-center gap-4 md:gap-8 px-2">
          <Unit value={timeLeft?.days    ?? 0} label="Días" />
          <Dot />
          <Unit value={timeLeft?.hours   ?? 0} label="Horas" />
          <Dot />
          <Unit value={timeLeft?.minutes ?? 0} label="Min" />
          <Dot />
          <Unit value={timeLeft?.seconds ?? 0} label="Seg" />
        </div>

        <div className="count-reveal reveal-hidden mt-10">
          <div className="flex items-center gap-4 justify-center mt-5">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/18" />
            <p className="font-display text-[0.9rem] tracking-[0.4em] text-white"
              style={{ fontWeight: 500 }}>
              10 · 10 · 2026
            </p>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/18" />
          </div>
        </div>

      </div>
    </section>
  );
}
