import Image from "next/image";
import Countdown from "@/components/sections/Countdown";
import RsvpForm from "@/components/sections/RsvpForm";
import Starfield from "@/components/illustrations/Starfield";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TarotCard from "@/components/ui/TarotCard";

export default function HomePage() {
  return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-6 pb-0">
        <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0" />
        <div className="absolute inset-0 pointer-events-none z-0"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,255,255,0.04) 0%, transparent 68%)" }} />

        <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center text-center gap-0 pt-14 pb-8">

          {/* Eyebrow */}
          <p className="font-display text-[0.85rem] tracking-[0.45em] text-white/85 mb-5 animate-fade-in-up"
            style={{ animationDelay: "0.05s" }}>
            Estás invitado a la boda de
          </p>

          {/* Nombre principal */}
          <h1 className="font-display text-[2.6rem] sm:text-[3.5rem] md:text-[4.5rem] tracking-[0.28em]
                         text-white leading-[1.1] animate-fade-in-up"
            style={{ animationDelay: "0.18s", fontWeight: 400 }}>
            Nicole &amp; Adrián
          </h1>

          {/* Separador */}
          <div className="flex items-center gap-3 w-full max-w-[220px] my-5 animate-fade-in-up"
            style={{ animationDelay: "0.28s" }}>
            <div className="h-px flex-1 bg-white/25" />
            <span className="text-white/35 text-[0.7rem]">✦</span>
            <div className="h-px flex-1 bg-white/25" />
          </div>

          {/* Ilustración */}
          <div className="w-[260px] sm:w-[320px] md:w-[380px] animate-fade-in-up animate-float"
            style={{ animationDelay: "0.38s" }}>
            <Image
              src="/assets/esqueletos-transparent.png"
              alt="Nicole y Adrián"
              width={600} height={900}
              priority
              className="w-full h-auto"
              style={{ filter: "drop-shadow(0 0 40px rgba(255,255,255,0.18))" }}
            />
          </div>

          {/* Fecha */}
          <p className="font-display text-[1.1rem] sm:text-[1.3rem] tracking-[0.5em] text-white/95
                        mt-3 mb-1 animate-fade-in-up"
            style={{ animationDelay: "0.52s", fontWeight: 300 }}>
            10 · 10 · 2026
          </p>
          <p className="font-display text-[0.88rem] tracking-[0.22em] text-white/80 mb-9 animate-fade-in-up"
            style={{ animationDelay: "0.6s", fontStyle: "italic", textTransform: "none" }}>
            — Hasta que la muerte nos separe —
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-[400px] animate-fade-in-up"
            style={{ animationDelay: "0.72s" }}>
            <a href="#info"
              className="font-display text-[0.85rem] tracking-[0.28em] border border-white/25 px-7 py-[1rem]
                         text-white/70 hover:border-white/50 hover:text-white/95 hover:bg-white/[0.03]
                         transition-all duration-300 cursor-pointer text-center w-full">
              Ver la invitación
            </a>
            <a href="#rsvp"
              className="font-display text-[0.85rem] tracking-[0.28em] border border-white/55 px-7 py-[1rem]
                         text-white/90 hover:border-white hover:text-white hover:bg-white/[0.06]
                         transition-all duration-300 cursor-pointer text-center w-full">
              Confirmar asistencia
            </a>
          </div>

          {/* Scroll cue */}
          <div className="mt-6 animate-float opacity-20">
            <svg width="14" height="26" viewBox="0 0 14 26" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="12" height="20" rx="6" stroke="white" strokeWidth="0.8"/>
              <circle cx="7" cy="7" r="1.5" fill="white"/>
            </svg>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROGRAMA — timeline
      ════════════════════════════════════════ */}
      <section id="info" className="relative pt-14 pb-8 px-4 overflow-hidden">
        <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-28" />
        <div className="relative z-10 max-w-4xl mx-auto">

          <ScrollReveal className="text-center mb-12">
            <div className="flex items-center gap-4 justify-center mb-6">
              <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-white/20" />
              <Image src="/assets/estrella-alpha.png" alt="" width={48} height={48}
                className="w-8 h-8 opacity-65" aria-hidden="true" loading="eager"/>
              <div className="h-px flex-1 max-w-[60px] bg-gradient-to-l from-transparent to-white/20" />
            </div>
            <h2 className="font-display text-[1rem] tracking-[0.4em] text-white mb-2"
              style={{ fontWeight: 400 }}>
              La noche comienza…
            </h2>
            <p className="font-display text-[0.82rem] tracking-[0.22em] text-white/80"
              style={{ fontStyle: "italic", fontWeight: 400, textTransform: "none" }}>
              10 de octubre de 2026
            </p>
          </ScrollReveal>

          {/* Timeline */}
          <div className="relative">
            <div className="hidden md:block absolute top-[0.85rem] left-[10%] right-[10%] h-px bg-white/12" />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-3">
              {[
                { hora: "16:00", evento: "Recepción" },
                { hora: "17:00", evento: "Ceremonia" },
                { hora: "18:00", evento: "Cóctel"    },
                { hora: "20:00", evento: "Banquete"  },
                { hora: "22:00", evento: "Fiesta"    },
              ].map(({ hora, evento }, i) => (
                <ScrollReveal key={evento} delay={i * 110} className="flex flex-col items-center gap-3 text-center">
                  <div className="w-[7px] h-[7px] border border-white/50 rotate-45 bg-black flex-shrink-0" />
                  <span className="font-display text-[2.2rem] md:text-[2.8rem] text-white leading-none"
                    style={{ fontWeight: 400, letterSpacing: "0.04em" }}>
                    {hora}
                  </span>
                  <span className="font-display text-[0.85rem] tracking-[0.32em] text-white/85"
                    style={{ fontWeight: 500 }}>
                    {evento}
                  </span>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={500} className="text-center mt-10">
            <p className="font-display text-[0.85rem] tracking-[0.18em] text-white/80 leading-loose"
              style={{ fontStyle: "italic", fontWeight: 400, textTransform: "none" }}>
              Prepárate para una noche que no querrás que termine.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TIRADA DE CARTAS
      ════════════════════════════════════════ */}
      <section className="relative pt-6 pb-12 px-4 overflow-hidden">
        <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-35" />
        <div className="relative z-10 max-w-4xl mx-auto">

          <ScrollReveal className="text-center mb-10">
            <p className="font-display text-[0.9rem] tracking-[0.4em] text-white/85 mb-2"
              style={{ fontWeight: 400 }}>
              Las cartas han sido tiradas
            </p>
            <p className="font-display text-[0.8rem] tracking-[0.16em] text-white/65"
              style={{ fontStyle: "italic", textTransform: "none" }}>
              Toca cada carta para revelar tu destino esa noche
            </p>
          </ScrollReveal>

          {/* ── Móvil: columna única carta→corazón→carta
               ── Desktop: grid 3 columnas lado a lado ── */}

          {/* Desktop grid wrapper (oculto en móvil) */}
          <div className="hidden md:grid md:grid-cols-3 md:gap-6 items-center">

            {/* Carta I — desktop */}
            <TarotCard rotation={-4} delay={0} label="I · El Estilo">
              <div className="border border-white/25 p-7 relative text-center bg-black flex flex-col justify-center"
                style={{ minHeight: "400px" }}>
                <div className="absolute inset-2 border border-white/8 pointer-events-none" />
                <div className="w-9 mx-auto mb-5 opacity-70">
                  <Image src="/assets/estrella-alpha.png" alt="" width={48} height={48}
                    className="w-full h-auto" aria-hidden="true" loading="eager"
                    style={{ mixBlendMode: "screen" }}/>
                </div>
                <h3 className="font-display text-[1rem] tracking-[0.28em] text-white mb-4">
                  Estilo &amp; Compañía
                </h3>
                <div className="w-8 h-px bg-white/20 mx-auto mb-5" />
                <p className="font-display text-[0.88rem] tracking-[0.16em] text-white/75 mb-3"
                  style={{ textTransform: "none" }}>
                  Código de vestimenta
                </p>
                <p className="font-display text-[1.3rem] tracking-[0.08em] text-white mb-6"
                  style={{ fontWeight: 300 }}>
                  Negro, en sintonía<br/>con la noche.
                </p>
                <div className="w-8 h-px bg-white/15 mx-auto mb-5" />
                <p className="font-display text-[0.88rem] tracking-[0.1em] text-white/75 leading-relaxed"
                  style={{ textTransform: "none" }}>
                  Celebración solo para adultos.
                </p>
              </div>
            </TarotCard>

            {/* Centro — desktop */}
            <ScrollReveal direction="scale" className="flex flex-col items-center gap-4 py-4">
              <div className="w-12 opacity-70 animate-glow">
                <Image src="/assets/estrella-alpha.png" alt="" width={96} height={96}
                  className="w-full h-auto" aria-hidden="true" loading="eager"
                  style={{ mixBlendMode: "screen" }}/>
              </div>
              <div className="w-52 animate-glow">
                <Image src="/assets/corazon-transparent.png" alt="Corazón" width={600} height={600}
                  className="w-full h-auto"
                  style={{ filter: "drop-shadow(0 0 28px rgba(255,255,255,0.15))" }}/>
              </div>
              <div className="w-10 opacity-65">
                <Image src="/assets/luna-alpha.png" alt="" width={96} height={96}
                  className="w-full h-auto" aria-hidden="true" loading="eager"
                  style={{ mixBlendMode: "screen" }}/>
              </div>
            </ScrollReveal>

            {/* Carta II — desktop */}
            <TarotCard rotation={3} delay={180} label="II · El Lugar">
              <div className="border border-white/25 p-7 relative text-center bg-black flex flex-col justify-center"
                style={{ minHeight: "400px" }}>
                <div className="absolute inset-2 border border-white/8 pointer-events-none" />
                <div className="w-9 mx-auto mb-5 opacity-70">
                  <Image src="/assets/luna-alpha.png" alt="" width={48} height={48}
                    className="w-full h-auto" aria-hidden="true" loading="eager"
                    style={{ mixBlendMode: "screen" }}/>
                </div>
                <h3 className="font-display text-[1rem] tracking-[0.28em] text-white mb-4">
                  Dónde nos vemos
                </h3>
                <div className="w-8 h-px bg-white/20 mx-auto mb-5" />
                <p className="font-display text-[1.05rem] tracking-[0.08em] text-white mb-1"
                  style={{ fontWeight: 300 }}>
                  El Bosque Secreto
                </p>
                <p className="font-display text-[0.82rem] tracking-[0.14em] text-white/60 mb-2"
                  style={{ textTransform: "none", fontStyle: "italic" }}>
                  by Finca El Cabildo
                </p>
                <p className="font-display text-[0.88rem] tracking-[0.08em] text-white/75 mb-7"
                  style={{ textTransform: "none" }}>
                  Ctra. Tramo de Unión<br/>La Adrada, Ávila
                </p>
                <a href="https://www.google.com/maps/place/El+Bosque+Secreto/@40.3188069,-4.6559447,17z/data=!3m1!4b1!4m6!3m5!1s0xd4043d9d9c60bd3:0x3bbe58b0b6d30514!8m2!3d40.3188029!4d-4.6510738!16s%2Fg%2F11fjbsw8xw?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank" rel="noopener noreferrer"
                  className="font-display text-[0.82rem] tracking-[0.25em] border border-white/30 px-6 py-3
                             text-white/80 hover:border-white/55 hover:text-white hover:bg-white/[0.04]
                             transition-all duration-300 cursor-pointer inline-block">
                  Cómo llegar
                </a>
              </div>
            </TarotCard>
          </div>

          {/* ── Móvil: carta → corazón → carta en columna ── */}
          <div className="flex flex-col gap-6 md:hidden">

            {/* Carta I — móvil */}
            <TarotCard rotation={-2} delay={0} label="I · El Estilo">
              <div className="border border-white/25 p-6 relative text-center bg-black flex flex-col justify-center"
                style={{ minHeight: "340px" }}>
                <div className="absolute inset-2 border border-white/8 pointer-events-none" />
                <div className="w-8 mx-auto mb-4 opacity-70">
                  <Image src="/assets/estrella-alpha.png" alt="" width={48} height={48}
                    className="w-full h-auto" aria-hidden="true" loading="eager"
                    style={{ mixBlendMode: "screen" }}/>
                </div>
                <h3 className="font-display text-[1rem] tracking-[0.28em] text-white mb-3">
                  Estilo &amp; Compañía
                </h3>
                <div className="w-8 h-px bg-white/20 mx-auto mb-4" />
                <p className="font-display text-[0.88rem] tracking-[0.14em] text-white/75 mb-2"
                  style={{ textTransform: "none" }}>
                  Código de vestimenta
                </p>
                <p className="font-display text-[1.25rem] tracking-[0.06em] text-white mb-5"
                  style={{ fontWeight: 300 }}>
                  Negro, en sintonía<br/>con la noche.
                </p>
                <div className="w-8 h-px bg-white/15 mx-auto mb-4" />
                <p className="font-display text-[0.88rem] tracking-[0.1em] text-white/75"
                  style={{ textTransform: "none" }}>
                  Celebración solo para adultos.
                </p>
              </div>
            </TarotCard>

            {/* Corazón separador — móvil */}
            <ScrollReveal direction="scale" className="flex flex-col items-center gap-3 py-6">
              <div className="w-8 opacity-60 animate-glow">
                <Image src="/assets/estrella-alpha.png" alt="" width={48} height={48}
                  className="w-full h-auto" aria-hidden="true" loading="eager"
                  style={{ mixBlendMode: "screen" }}/>
              </div>
              <div className="w-40 animate-glow">
                <Image src="/assets/corazon-transparent.png" alt="Corazón" width={600} height={600}
                  className="w-full h-auto"
                  style={{ filter: "drop-shadow(0 0 24px rgba(255,255,255,0.18))" }}/>
              </div>
              <div className="w-8 opacity-55">
                <Image src="/assets/luna-alpha.png" alt="" width={48} height={48}
                  className="w-full h-auto" aria-hidden="true" loading="eager"
                  style={{ mixBlendMode: "screen" }}/>
              </div>
            </ScrollReveal>

            {/* Carta II — móvil */}
            <TarotCard rotation={2} delay={120} label="II · El Lugar">
              <div className="border border-white/25 p-6 relative text-center bg-black flex flex-col justify-center"
                style={{ minHeight: "340px" }}>
                <div className="absolute inset-2 border border-white/8 pointer-events-none" />
                <div className="w-8 mx-auto mb-4 opacity-70">
                  <Image src="/assets/luna-alpha.png" alt="" width={48} height={48}
                    className="w-full h-auto" aria-hidden="true" loading="eager"
                    style={{ mixBlendMode: "screen" }}/>
                </div>
                <h3 className="font-display text-[1rem] tracking-[0.28em] text-white mb-3">
                  Dónde nos vemos
                </h3>
                <div className="w-8 h-px bg-white/20 mx-auto mb-4" />
                <p className="font-display text-[1.05rem] tracking-[0.08em] text-white mb-1"
                  style={{ fontWeight: 300 }}>
                  El Bosque Secreto
                </p>
                <p className="font-display text-[0.82rem] tracking-[0.12em] text-white/60 mb-2"
                  style={{ textTransform: "none", fontStyle: "italic" }}>
                  by Finca El Cabildo
                </p>
                <p className="font-display text-[0.88rem] tracking-[0.08em] text-white/75 mb-6"
                  style={{ textTransform: "none" }}>
                  Ctra. Tramo de Unión<br/>La Adrada, Ávila
                </p>
                <a href="https://www.google.com/maps/place/El+Bosque+Secreto/@40.3188069,-4.6559447,17z/data=!3m1!4b1!4m6!3m5!1s0xd4043d9d9c60bd3:0x3bbe58b0b6d30514!8m2!3d40.3188029!4d-4.6510738!16s%2Fg%2F11fjbsw8xw?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank" rel="noopener noreferrer"
                  className="font-display text-[0.82rem] tracking-[0.22em] border border-white/30 px-6 py-3
                             text-white/80 hover:border-white/55 hover:text-white hover:bg-white/[0.04]
                             transition-all duration-300 cursor-pointer inline-block">
                  Cómo llegar
                </a>
              </div>
            </TarotCard>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CUENTA ATRÁS
      ════════════════════════════════════════ */}
      <Countdown />

      {/* ════════════════════════════════════════
          RSVP
      ════════════════════════════════════════ */}
      <RsvpForm />

      {/* Footer */}
      <footer className="py-14 px-6 text-center border-t border-white/8">
        <ScrollReveal direction="fade">
          <div className="flex items-center justify-center gap-5 mb-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/12" />
            <Image src="/assets/estrella-alpha.png" alt="" width={32} height={32}
              className="w-4 h-4 opacity-20" aria-hidden="true"/>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/12" />
          </div>
          <p className="font-display text-[0.75rem] tracking-[0.35em] text-white/50">
            Nicole &amp; Adrián — 10 · 10 · 2026
          </p>
        </ScrollReveal>
      </footer>

    </main>
  );
}
