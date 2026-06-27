import CrescentMoon from "@/components/illustrations/CrescentMoon";

const events = [
  { time: "17:00 h", label: "Ceremonia" },
  { time: "18:00 h", label: "Cóctel" },
  { time: "20:00 h", label: "Banquete" },
  { time: "22:00 h", label: "Fiesta" },
];

export default function Schedule() {
  return (
    <section id="programa" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-lg mx-auto">
        {/* Luna */}
        <div className="w-64 md:w-80 mx-auto mb-4">
          <CrescentMoon />
        </div>

        {/* Título */}
        <div className="text-center mb-16">
          <h2
            className="font-display text-2xl md:text-3xl text-white/90 mb-3"
            style={{ fontWeight: 300 }}
          >
            La noche comienza…
          </h2>
          <div className="ornament-line">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 0L7 4.5L12 6L7 7.5L6 12L5 7.5L0 6L5 4.5L6 0Z" fill="white" opacity="0.3"/>
            </svg>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative pl-8">
          {/* Línea vertical */}
          <div
            className="absolute left-0 top-3 bottom-3 w-px bg-gradient-to-b from-white/5 via-white/20 to-white/5 animate-line-grow"
          />

          <div className="flex flex-col gap-10">
            {events.map((ev, i) => (
              <div key={i} className="relative flex items-start gap-6">
                {/* Punto en la línea */}
                <div className="absolute -left-[0.3rem] top-[0.35rem] w-2.5 h-2.5 border border-white/40 rotate-45 bg-black" />

                {/* Hora */}
                <div
                  className="font-display text-2xl md:text-3xl text-white/85 min-w-[6rem]"
                  style={{ fontWeight: 300, letterSpacing: "0.1em" }}
                >
                  {ev.time}
                </div>

                {/* Separador */}
                <div className="w-4 h-px bg-white/20 mt-4 shrink-0" />

                {/* Evento */}
                <div
                  className="font-display text-2xl md:text-3xl text-white/60"
                  style={{ fontWeight: 300, letterSpacing: "0.18em" }}
                >
                  {ev.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie */}
        <div className="text-center mt-16">
          <div className="ornament-line mb-6">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <circle cx="4" cy="4" r="3" stroke="white" strokeWidth="0.5" opacity="0.3"/>
            </svg>
          </div>
          <p
            className="font-display text-sm tracking-[0.2em] text-white/35 leading-relaxed"
            style={{ fontStyle: "italic" }}
          >
            Prepárate para una noche
            <br />
            que no querrás que termine
          </p>
        </div>
      </div>
    </section>
  );
}
