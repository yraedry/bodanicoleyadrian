import { z } from "zod";

export const rsvpSchema = z
  .object({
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

    acompanante: z.enum(["si", "no"]).optional(),

    nombre_acompanante: z.string().max(100).optional(),

    alergias_acompanante: z.string().max(500).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.asistencia === "si" && data.acompanante === undefined) {
      ctx.addIssue({
        path: ["acompanante"],
        code: z.ZodIssueCode.custom,
        message: "Indica si vendrás con acompañante",
      });
    }

    if (data.asistencia === "si" && data.acompanante === "si") {
      if (!data.nombre_acompanante || data.nombre_acompanante.trim().length < 2) {
        ctx.addIssue({
          path: ["nombre_acompanante"],
          code: z.ZodIssueCode.custom,
          message: "Escribe el nombre completo de tu acompañante",
        });
      }
    }
  });

export type RsvpInput = z.infer<typeof rsvpSchema>;
