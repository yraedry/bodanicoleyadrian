"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { rsvpSchema, type RsvpInput } from "@/lib/rsvp-schema";
import { submitRsvp } from "@/app/rsvp/actions";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Starfield from "@/components/illustrations/Starfield";

export default function RsvpForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<"si" | "no" | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RsvpInput>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { asistencia: undefined, acompanante: undefined },
  });

  const asistencia  = watch("asistencia");
  const acompanante = watch("acompanante");

  const handleAsistenciaChange = (val: "si" | "no") => {
    setValue("asistencia", val, { shouldValidate: true });
    if (val === "no") {
      setValue("acompanante", undefined);
      setValue("nombre_acompanante", "");
      setValue("alergias_acompanante", "");
      setValue("alergias_invitado", "");
    }
  };

  const handleAcompananteChange = (val: "si" | "no") => {
    setValue("acompanante", val, { shouldValidate: true });
    if (val === "no") {
      setValue("nombre_acompanante", "");
      setValue("alergias_acompanante", "");
    }
  };

  async function onSubmit(data: RsvpInput) {
    setIsSubmitting(true);
    setIsDuplicate(false);
    try {
      const result = await submitRsvp(data);
      if (result.ok) {
        setSubmitted(data.asistencia);
      } else if (result.error === "DUPLICATE_EMAIL") {
        setIsDuplicate(true);
      } else {
        toast.error(result.error, {
          action: {
            label: "Reintentar",
            onClick: () => handleSubmit(onSubmit)(),
          },
          duration: 8000,
        });
      }
    } catch {
      toast.error("Error inesperado. Inténtalo de nuevo.", { duration: 6000 });
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Estado: ya confirmado ──
  if (submitted !== null) {
    const attending = submitted === "si";
    return (
      <section id="rsvp" className="relative py-32 px-6 overflow-hidden">
        <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25" />
        <div className="relative z-10 max-w-lg mx-auto text-center animate-scale-in">
          <div className="w-14 h-14 border border-white/30 rotate-45 mx-auto mb-10 flex items-center justify-center">
            <svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="-rotate-45" aria-hidden="true">
              {attending
                ? <path d="M1 7.5L7 13.5L19 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                : <path d="M3 3L17 17M17 3L3 17" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
              }
            </svg>
          </div>
          <p className="font-display text-2xl md:text-3xl tracking-[0.25em] text-white mb-5"
            style={{ fontWeight: 300 }}>
            {attending ? "¡Nos vemos pronto!" : "Te echaremos de menos"}
          </p>
          <p className="font-display text-[0.9rem] tracking-[0.15em] text-white/65 leading-[2.2]"
            style={{ textTransform: "none" }}>
            {attending
              ? <>Tu confirmación ha sido recibida.<br/>Te esperamos con todo nuestro corazón<br/>el <span className="text-white/90">10 · 10 · 2026</span>.</>
              : <>Hemos recibido tu respuesta.<br/>Esperamos poder contar contigo en otra ocasión.</>
            }
          </p>
        </div>
      </section>
    );
  }

  // ── Estado: email duplicado ──
  if (isDuplicate) {
    return (
      <section id="rsvp" className="relative py-32 px-6 overflow-hidden">
        <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25" />
        <div className="relative z-10 max-w-lg mx-auto text-center animate-scale-in">
          <div className="w-14 h-14 border border-white/20 rotate-45 mx-auto mb-10 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="-rotate-45" aria-hidden="true">
              <path d="M9 2v8M9 14v1" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <p className="font-display text-2xl tracking-[0.25em] text-white mb-5"
            style={{ fontWeight: 300 }}>
            Ya tienes respuesta enviada
          </p>
          <p className="font-display text-[0.9rem] tracking-[0.15em] text-white/65 leading-[2.2]"
            style={{ textTransform: "none" }}>
            Tu correo ya está registrado.<br/>
            Si necesitas cambiar algo, escríbenos directamente.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="relative py-16 px-6 overflow-hidden">
      <Starfield className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25" />
      <div className="relative z-10 max-w-md mx-auto">

        {/* Cabecera */}
        <ScrollReveal className="text-center mb-10">
          <p className="font-display text-[0.75rem] tracking-[0.55em] text-white/50 mb-4">✦</p>
          <h2 className="font-display text-2xl md:text-3xl tracking-[0.2em] md:tracking-[0.28em] text-white mb-4"
            style={{ fontWeight: 300 }}>
            Confirma tu asistencia
          </h2>
          <div className="w-10 h-px bg-white/20 mx-auto mt-5 mb-4" />
          <p className="font-display text-[0.9rem] tracking-[0.15em] text-white/75 leading-loose"
            style={{ fontWeight: 500, textTransform: "none" }}>
            Antes del 10 de septiembre de 2026
          </p>
        </ScrollReveal>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-7">

          {/* ── Nombre ── */}
          <ScrollReveal delay={60}>
            <div>
              <label htmlFor="nombre" className="wedding-label">Tu nombre completo</label>
              <input
                id="nombre"
                type="text"
                autoComplete="name"
                className="wedding-input"
                placeholder="Escribe tu nombre…"
                aria-invalid={!!errors.nombre}
                aria-describedby={errors.nombre ? "nombre-error" : undefined}
                {...register("nombre")}
              />
              {errors.nombre && (
                <p id="nombre-error" role="alert" className="form-error">
                  {errors.nombre.message}
                </p>
              )}
            </div>
          </ScrollReveal>

          {/* ── Email ── */}
          <ScrollReveal delay={100}>
            <div>
              <label htmlFor="email" className="wedding-label">Tu correo electrónico</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className="wedding-input"
                placeholder="tu@correo.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="form-error">
                  {errors.email.message}
                </p>
              )}
            </div>
          </ScrollReveal>

          {/* ── ¿Asistirás? ── */}
          <ScrollReveal delay={140}>
            <fieldset>
              <legend className="wedding-label mb-5">¿Asistirás a la boda?</legend>
              <div className="flex gap-3">
                {(["si", "no"] as const).map((val) => (
                  <label key={val}
                    className={`radio-card flex-1 cursor-pointer ${asistencia === val ? "selected" : ""}`}>
                    <input
                      type="radio"
                      value={val}
                      className="sr-only"
                      checked={asistencia === val}
                      onChange={() => handleAsistenciaChange(val)}
                    />
                    {val === "si" ? "Sí, allí estaré" : "No podré ir"}
                  </label>
                ))}
              </div>
              {errors.asistencia && (
                <p role="alert" className="form-error">{errors.asistencia.message}</p>
              )}
            </fieldset>
          </ScrollReveal>

          {/* ── Campos solo si asiste ── */}
          {asistencia === "si" && (
            <>
              {/* Intolerancias del invitado */}
              <ScrollReveal delay={60}>
                <div>
                  <label htmlFor="alergias_invitado" className="wedding-label">
                    Tus intolerancias o alergias
                    <span className="ml-2 normal-case tracking-normal text-white/50 text-[0.8rem]"
                      style={{ letterSpacing: "0.04em" }}>(opcional)</span>
                  </label>
                  <p id="alergias-hint" className="form-hint">
                    Las necesitamos para el catering.
                  </p>
                  <textarea
                    id="alergias_invitado"
                    rows={3}
                    className="wedding-input resize-none"
                    placeholder="Ej: gluten, lactosa, frutos secos…"
                    aria-describedby="alergias-hint"
                    style={{ paddingTop: "0.5rem" }}
                    {...register("alergias_invitado")}
                  />
                </div>
              </ScrollReveal>

              <div className="w-full h-px bg-white/10" />

              {/* ¿Acompañante? */}
              <ScrollReveal>
                <fieldset>
                  <legend className="wedding-label mb-5">¿Vendrás con acompañante?</legend>
                  <div className="flex gap-3">
                    {(["si", "no"] as const).map((val) => (
                      <label key={val}
                        className={`radio-card flex-1 cursor-pointer ${acompanante === val ? "selected" : ""}`}>
                        <input
                          type="radio"
                          value={val}
                          className="sr-only"
                          checked={acompanante === val}
                          onChange={() => handleAcompananteChange(val)}
                        />
                        {val === "si" ? "Sí" : "No"}
                      </label>
                    ))}
                  </div>
                  {errors.acompanante && (
                    <p role="alert" className="form-error">{errors.acompanante.message}</p>
                  )}
                </fieldset>
              </ScrollReveal>

              {/* Datos del acompañante */}
              {acompanante === "si" && (
                <>
                  <ScrollReveal>
                    <div>
                      <label htmlFor="nombre_acompanante" className="wedding-label">
                        Nombre completo del acompañante
                      </label>
                      <input
                        id="nombre_acompanante"
                        type="text"
                        className="wedding-input"
                        placeholder="Nombre de tu acompañante…"
                        aria-invalid={!!errors.nombre_acompanante}
                        aria-describedby={errors.nombre_acompanante ? "acomp-error" : undefined}
                        {...register("nombre_acompanante")}
                      />
                      {errors.nombre_acompanante && (
                        <p id="acomp-error" role="alert" className="form-error">
                          {errors.nombre_acompanante.message}
                        </p>
                      )}
                    </div>
                  </ScrollReveal>

                  <ScrollReveal>
                    <div>
                      <label htmlFor="alergias_acompanante" className="wedding-label">
                        Intolerancias o alergias del acompañante
                        <span className="ml-2 normal-case tracking-normal text-white/50 text-[0.8rem]"
                          style={{ letterSpacing: "0.04em" }}>(opcional)</span>
                      </label>
                      <p id="alergias-acomp-hint" className="form-hint">
                        También la necesitamos para el catering.
                      </p>
                      <textarea
                        id="alergias_acompanante"
                        rows={3}
                        className="wedding-input resize-none"
                        placeholder="Ej: nueces, huevo, soja…"
                        aria-describedby="alergias-acomp-hint"
                        style={{ paddingTop: "0.5rem" }}
                        {...register("alergias_acompanante")}
                      />
                    </div>
                  </ScrollReveal>
                </>
              )}
            </>
          )}

          {/* ── Submit ── */}
          <ScrollReveal delay={80}>
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="w-full font-display text-[0.88rem] tracking-[0.35em] border border-white/40 py-[1.1rem]
                         text-white/90 hover:border-white/70 hover:text-white hover:bg-white/[0.04]
                         transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              {isSubmitting
                ? <span className="inline-flex items-center gap-3">
                    <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Enviando…
                  </span>
                : "Confirmar asistencia"
              }
            </button>
          </ScrollReveal>

          <p className="font-display text-[0.85rem] tracking-[0.12em] text-white/55 text-center leading-loose"
            style={{ textTransform: "none", fontStyle: "italic" }}>
            Te esperamos con todo nuestro corazón.
          </p>

        </form>
      </div>
    </section>
  );
}
