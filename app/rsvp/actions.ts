"use server";
import { rsvpSchema, type RsvpInput } from "@/lib/rsvp-schema";
import { postToAppsScript } from "@/lib/sheets";

const URL_PLACEHOLDER = "https://script.google.com/macros/s/TU_ID_AQUI/exec";
const SECRET_PLACEHOLDER = "cambia_esto_por_un_secreto_aleatorio";

function isConfigured(): boolean {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.RSVP_SHARED_SECRET;
  return !!(url && url !== URL_PLACEHOLDER && secret && secret !== SECRET_PLACEHOLDER);
}

export async function submitRsvp(
  data: RsvpInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  const parsed = rsvpSchema.safeParse(data);

  if (!parsed.success) {
    return { ok: false, error: "Datos inválidos" };
  }

  // En desarrollo sin configurar: simular éxito y loggar los datos
  if (!isConfigured()) {
    console.log("[submitRsvp] MODO SIMULACIÓN — configura .env.local para enviar a Google Sheets");
    console.log("[submitRsvp] Datos recibidos:", JSON.stringify(parsed.data, null, 2));
    // Simular latencia de red
    await new Promise(r => setTimeout(r, 800));
    return { ok: true };
  }

  try {
    await postToAppsScript(parsed.data);
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "UNKNOWN";
    console.error("[submitRsvp]", msg);

    if (msg === "DUPLICATE_EMAIL") {
      return { ok: false, error: "DUPLICATE_EMAIL" };
    }
    if (msg === "TIMEOUT") {
      return { ok: false, error: "La conexión tardó demasiado. Inténtalo de nuevo." };
    }
    if (msg === "NETWORK") {
      return { ok: false, error: "Sin conexión. Comprueba tu red y vuelve a intentarlo." };
    }
    return { ok: false, error: "No pudimos guardar tu confirmación. Inténtalo en unos momentos." };
  }
}
