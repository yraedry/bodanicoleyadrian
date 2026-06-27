export default function DressCode() {
  return (
    <section id="dresscode" className="relative py-24 px-6">
      <div className="max-w-lg mx-auto text-center">
        {/* Separador superior */}
        <div className="ornament-line mb-16">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2L13.5 9L21 12L13.5 15L12 22L10.5 15L3 12L10.5 9L12 2Z"
              stroke="white" strokeWidth="0.8" fill="none" opacity="0.35"/>
          </svg>
        </div>

        {/* Título */}
        <h2
          className="font-display text-2xl md:text-3xl text-white/85 mb-3"
          style={{ fontWeight: 300 }}
        >
          Estilo &amp; Compañía
        </h2>

        <div className="ornament-line my-8">
          <span className="font-display text-[0.6rem] tracking-[0.3em] text-white/25">✦</span>
        </div>

        {/* Dress code */}
        <div className="mb-12">
          <p
            className="font-display text-3xl md:text-4xl text-white leading-snug mb-3"
            style={{ fontWeight: 300, letterSpacing: "0.15em" }}
          >
            Negro de pies
            <br />a cabeza
          </p>
          <p
            className="font-display text-xs tracking-[0.28em] text-white/35 mt-4"
          >
            (incluidos accesorios)
          </p>
        </div>

        {/* Ilustración visual — cuadrado con detalles geométricos */}
        <div className="relative mx-auto w-24 h-24 mb-12">
          <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect x="4" y="4" width="88" height="88" stroke="white" strokeWidth="0.8" opacity="0.2"/>
            <rect x="12" y="12" width="72" height="72" stroke="white" strokeWidth="0.5" opacity="0.12"/>
            <line x1="4" y1="4" x2="92" y2="92" stroke="white" strokeWidth="0.4" opacity="0.1"/>
            <line x1="92" y1="4" x2="4" y2="92" stroke="white" strokeWidth="0.4" opacity="0.1"/>
            {/* Silueta mínima de traje */}
            <path d="M36 30 L32 44 L28 44 L32 72 L64 72 L68 44 L64 44 L60 30 C56 26 40 26 36 30Z"
              stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
            <path d="M46 30 L48 40 L50 30" stroke="white" strokeWidth="0.8" fill="none" opacity="0.4"/>
          </svg>
        </div>

        {/* Nota adultos */}
        <div className="border border-white/10 p-6 max-w-xs mx-auto">
          <p
            className="font-display text-xs tracking-[0.22em] text-white/35 leading-loose"
          >
            Aunque adoramos a los más pequeños,
            <br />
            esta celebración será
            <br />
            <span className="text-white/55">solo para adultos.</span>
          </p>
        </div>

        {/* Separador inferior */}
        <div className="ornament-line mt-16">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2L13.5 9L21 12L13.5 15L12 22L10.5 15L3 12L10.5 9L12 2Z"
              stroke="white" strokeWidth="0.8" fill="none" opacity="0.35"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
