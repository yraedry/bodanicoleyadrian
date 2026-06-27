import Link from "next/link";
import Image from "next/image";
import Starfield from "@/components/illustrations/Starfield";

export const metadata = {
  title: "¡Hasta pronto! — Nicole & Adrián",
};

export default function GraciasPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <Starfield className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 max-w-md mx-auto">
        <div className="w-44 mx-auto mb-10 animate-glow animate-float">
          <Image
            src="/assets/corazon-alpha.png"
            alt="Corazón anatómico"
            width={260}
            height={390}
            className="w-full h-auto"
          />
        </div>

        <div className="font-display text-[0.6rem] tracking-[0.38em] text-white/30 mb-6">
          — Confirmación recibida —
        </div>

        <h1 className="font-display text-4xl md:text-5xl text-white mb-6"
          style={{ fontWeight: 300, letterSpacing: "0.12em" }}>
          ¡Nos vemos<br />el 10.10.2026!
        </h1>

        <div className="ornament-line my-8">
          <Image src="/assets/estrella-alpha.png" alt="" width={24} height={24} className="opacity-25" aria-hidden="true"/>
        </div>

        <p className="font-display text-sm tracking-[0.18em] text-white/40 leading-loose mb-12">
          Tu respuesta ha llegado a nuestros corazones.<br />
          Te esperamos vestido de negro de pies a cabeza<br />
          en El Bosque Secreto.
        </p>

        <Link href="/"
          className="font-display text-xs tracking-[0.28em] border border-white/20 px-8 py-4 text-white/50 hover:border-white/50 hover:text-white/80 transition-all duration-300">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
