import type { Metadata } from "next";
import { Cormorant_Garamond, UnifrakturMaguntia, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const unifraktur = UnifrakturMaguntia({
  variable: "--font-fraktur",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nicole & Adrian — 10.10.2026",
  description: "Estás invitado a la boda de Nicole & Adrian el 10 de octubre de 2026 en El Bosque Secreto by Finca El Cabildo.",
  openGraph: {
    title: "Nicole & Adrian — 10.10.2026",
    description: "Confirma tu asistencia a la boda más especial del año.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${unifraktur.variable} ${geistMono.variable}`}
    >
      <body className="min-h-full bg-black text-white">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "#0a0a0a",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              fontFamily: "var(--font-cormorant), Georgia, serif",
              letterSpacing: "0.05em",
            },
          }}
        />
      </body>
    </html>
  );
}
