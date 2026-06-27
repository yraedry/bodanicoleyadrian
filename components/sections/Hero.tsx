import AnatomicalHeart from "@/components/illustrations/AnatomicalHeart";
import Starfield from "@/components/illustrations/Starfield";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Starfield de fondo */}
      <Starfield className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Degradado radial sutil para dar profundidad */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        {/* Encabezado superior */}
        <div
          className="font-display text-xs tracking-[0.35em] text-white/40 mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          — Estás invitado —
        </div>

        {/* Texto en arco superior — simulado con letter-spacing y líneas */}
        <div
          className="font-display text-sm md:text-base tracking-[0.3em] text-white/70 mb-1 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          A la boda de
        </div>

        {/* Nombres principales */}
        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl text-white leading-none mb-2 animate-fade-in-up"
          style={{
            animationDelay: "0.35s",
            fontWeight: 300,
            letterSpacing: "0.08em",
          }}
        >
          Nicole
        </h1>
        <div
          className="font-display text-2xl md:text-3xl text-white/50 tracking-[0.4em] mb-2 animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          &amp;
        </div>
        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl text-white leading-none mb-10 animate-fade-in-up"
          style={{
            animationDelay: "0.5s",
            fontWeight: 300,
            letterSpacing: "0.08em",
          }}
        >
          Adrian
        </h1>

        {/* Corazón anatómico */}
        <div
          className="w-48 md:w-64 my-4 animate-fade-in-up animate-heartbeat animate-glow"
          style={{ animationDelay: "0.7s" }}
        >
          <AnatomicalHeart />
        </div>

        {/* Banner fecha */}
        <div
          className="relative my-8 w-full max-w-xs animate-fade-in-up"
          style={{ animationDelay: "0.9s" }}
        >
          {/* SVG de la cinta */}
          <svg viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            {/* Extremos de la cinta */}
            <path d="M0 30 L30 10 L30 70 L0 50 Z" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
            <path d="M320 30 L290 10 L290 70 L320 50 Z" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
            {/* Cuerpo de la cinta */}
            <rect x="28" y="8" width="264" height="64" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
            <rect x="32" y="12" width="256" height="56" stroke="white" strokeWidth="0.5" fill="none" opacity="0.25"/>
            {/* Texto */}
            <text
              x="160" y="46"
              textAnchor="middle"
              fill="white"
              fontSize="22"
              fontFamily="var(--font-cormorant), Georgia, serif"
              letterSpacing="6"
              fontWeight="400"
            >
              10.10.2026
            </text>
          </svg>
        </div>

        {/* Separador ornamental */}
        <div
          className="ornament-line w-full max-w-xs my-4 animate-fade-in-up"
          style={{ animationDelay: "1.05s" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill="white" opacity="0.35"/>
          </svg>
        </div>

        {/* Subtítulo */}
        <p
          className="font-display text-xs md:text-sm tracking-[0.22em] text-white/45 max-w-sm leading-relaxed mt-2 mb-10 animate-fade-in-up"
          style={{ animationDelay: "1.15s" }}
        >
          Confirma antes de un mes de la boda…
          <br />
          o te echaremos de menos…
        </p>

        {/* CTA */}
        <a
          href="#rsvp"
          className="font-display text-xs tracking-[0.3em] border border-white/25 px-10 py-4 text-white/80 hover:border-white/70 hover:text-white transition-all duration-300 hover:bg-white/5 animate-fade-in-up"
          style={{ animationDelay: "1.3s" }}
        >
          Confirmar asistencia
        </a>

        {/* Flecha scroll */}
        <div
          className="mt-16 animate-float animate-fade-in-up opacity-40"
          style={{ animationDelay: "1.8s" }}
        >
          <svg width="20" height="32" viewBox="0 0 20 32" fill="none" aria-hidden="true">
            <line x1="10" y1="0" x2="10" y2="28" stroke="white" strokeWidth="1"/>
            <path d="M4 22 L10 30 L16 22" stroke="white" strokeWidth="1" fill="none"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
