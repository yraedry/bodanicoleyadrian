const MAPS_URL =
  "https://maps.google.com/?q=Finca+El+Cabildo+El+Bosque+Secreto+Sevilla";

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-24 px-6">
      <div className="max-w-lg mx-auto text-center">
        {/* Ícono de brújula SVG */}
        <div className="mx-auto w-16 h-16 mb-12 opacity-60">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="1"/>
            <circle cx="32" cy="32" r="22" stroke="white" strokeWidth="0.5" opacity="0.4"/>
            {/* Aguja norte */}
            <path d="M32 12 L35 32 L32 30 L29 32 Z" fill="white" opacity="0.9"/>
            {/* Aguja sur */}
            <path d="M32 52 L35 32 L32 34 L29 32 Z" fill="white" opacity="0.3"/>
            {/* Marcas cardinales */}
            <line x1="32" y1="6" x2="32" y2="10" stroke="white" strokeWidth="1" opacity="0.5"/>
            <line x1="32" y1="54" x2="32" y2="58" stroke="white" strokeWidth="1" opacity="0.5"/>
            <line x1="6" y1="32" x2="10" y2="32" stroke="white" strokeWidth="1" opacity="0.5"/>
            <line x1="54" y1="32" x2="58" y2="32" stroke="white" strokeWidth="1" opacity="0.5"/>
            {/* Letras cardinales */}
            <text x="32" y="5" textAnchor="middle" fill="white" fontSize="5"
              fontFamily="var(--font-cormorant), Georgia, serif" letterSpacing="0" opacity="0.6">N</text>
          </svg>
        </div>

        {/* Título */}
        <h2
          className="font-display text-2xl md:text-3xl text-white/85 mb-4"
          style={{ fontWeight: 300 }}
        >
          Ubicación
        </h2>

        <div className="ornament-line my-8">
          <span className="font-display text-[0.6rem] tracking-[0.3em] text-white/25">✦</span>
        </div>

        {/* Nombre del lugar */}
        <div className="mb-3">
          <p
            className="font-display text-3xl md:text-4xl text-white leading-snug"
            style={{ fontWeight: 300, letterSpacing: "0.12em" }}
          >
            El Bosque Secreto
          </p>
          <p
            className="font-display text-sm tracking-[0.25em] text-white/40 mt-2"
          >
            by Finca El Cabildo
          </p>
        </div>

        {/* Botón de mapa */}
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-display text-xs tracking-[0.28em] border border-white/22 px-8 py-4 text-white/70 hover:border-white/60 hover:text-white transition-all duration-300 hover:bg-white/4 mt-10 group"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 group-hover:scale-110 transition-transform">
            <path d="M7 1C4.79 1 3 2.79 3 5C3 8 7 13 7 13C7 13 11 8 11 5C11 2.79 9.21 1 7 1Z"
              stroke="white" strokeWidth="1" fill="none" opacity="0.7"/>
            <circle cx="7" cy="5" r="1.5" fill="white" opacity="0.7"/>
          </svg>
          Cómo llegar
        </a>

        {/* Mapa estático decorativo */}
        <div className="mt-14 border border-white/8 p-1">
          <div className="border border-white/5 p-8 bg-white/2">
            <svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full opacity-25">
              {/* Carreteras decorativas */}
              <path d="M0 80 C60 60 100 100 160 80 C220 60 260 100 320 80" stroke="white" strokeWidth="1.5" fill="none"/>
              <path d="M80 0 C90 40 70 120 80 160" stroke="white" strokeWidth="1" fill="none"/>
              <path d="M200 0 C210 40 190 120 200 160" stroke="white" strokeWidth="0.8" fill="none"/>
              <path d="M0 120 C80 110 160 130 240 115 L320 120" stroke="white" strokeWidth="0.5" fill="none"/>
              {/* Marcador */}
              <path d="M160 55 C155 55 151 59 151 64 C151 72 160 80 160 80 C160 80 169 72 169 64 C169 59 165 55 160 55Z"
                fill="white" opacity="0.9"/>
              <circle cx="160" cy="64" r="3" fill="black"/>
              {/* Nombre */}
              <text x="160" y="96" textAnchor="middle" fill="white" fontSize="7"
                fontFamily="var(--font-cormorant), Georgia, serif" letterSpacing="2">
                EL BOSQUE SECRETO
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
