import { RsvpInput } from "./rsvp-schema";

export async function postToAppsScript(data: RsvpInput): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.RSVP_SHARED_SECRET;

  if (!url) throw new Error("GOOGLE_SHEETS_WEBHOOK_URL no está configurada");
  if (!secret) throw new Error("RSVP_SHARED_SECRET no está configurada");

  const acomp = data.acompanantes ?? [];

  const payload = {
    secret,
    timestamp: new Date().toISOString(),
    nombre: data.nombre,
    email: data.email,
    asistencia: data.asistencia === "si" ? "Sí" : "No",
    alergias_invitado: data.alergias_invitado || "",
    acompanantes_count: acomp.length,
    acompanantes_texto: acomp
      .map((a) =>
        a.alergias?.trim()
          ? `${a.nombre} (alergias: ${a.alergias.trim()})`
          : a.nombre
      )
      .join("; "),
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12_000),
    });
  } catch (err) {
    if (err instanceof Error && err.name === "TimeoutError") {
      throw new Error("TIMEOUT");
    }
    throw new Error("NETWORK");
  }

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  // Apps Script siempre devuelve 200; los errores internos llegan en el body
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return; // si no devuelve JSON lo tratamos como éxito
  }

  if (body && typeof body === "object") {
    // Apps Script devuelve { ok: true } en éxito, { ok: false, error: "..." } en fallo
    // También aceptamos { success: true } por compatibilidad
    const isOk = ("ok" in body && body.ok === true) || ("success" in body && body.success === true);
    const isFail = ("ok" in body && body.ok === false) || ("success" in body && body.success === false);
    if (isFail) {
      const msg = "error" in body && typeof body.error === "string" ? body.error : "Apps Script error";
      // Propagar DUPLICATE_EMAIL tal cual para que actions.ts lo detecte
      throw new Error(msg === "DUPLICATE_EMAIL" ? "DUPLICATE_EMAIL" : `SCRIPT: ${msg}`);
    }
    // Si el body no tiene ok ni success, lo tratamos como éxito (respuesta inesperada pero no fallo)
    void isOk;
  }
}
