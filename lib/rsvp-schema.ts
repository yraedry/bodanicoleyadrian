import { z } from "zod";

export const rsvpSchema = z.object({
  nombre: z
    .string()
    .min(2, "Por favor escribe tu nombre completo")
    .max(100, "Nombre demasiado largo"),

  email: z
    .string()
    .min(1, "Por favor escribe tu correo electrónico")
    .email("El formato del correo no es válido")
    .max(200, "Correo demasiado largo")
    .transform((v) => v.trim().toLowerCase()),

  asistencia: z.enum(["si", "no"], {
    error: "Indica si asistirás a la boda",
  }),

  alergias_invitado: z.string().max(500).optional(),

  acompanantes: z
    .array(
      z.object({
        nombre: z
          .string()
          .trim()
          .min(2, "Escribe el nombre completo del acompañante")
          .max(100, "Nombre demasiado largo"),
        alergias: z.string().max(500).optional(),
      })
    )
    .max(10)
    .default([]),
});

/** Tipo de entrada al schema (el que usa useForm en el formulario) */
export type RsvpFormValues = z.input<typeof rsvpSchema>;

/** Tipo de salida del schema (el que recibe el server action, tras validación y defaults) */
export type RsvpInput = z.output<typeof rsvpSchema>;
