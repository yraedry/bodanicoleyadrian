/**
 * Google Apps Script — Boda Nicole & Adrian
 *
 * Instrucciones de despliegue:
 * 1. Abre la Google Sheet "Boda Nicole & Adrian — RSVP"
 * 2. Extensiones > Apps Script
 * 3. Pega este código y guarda
 * 4. Implementar > Nueva implementación > Tipo: Web App
 *    - Ejecutar como: Yo (tu cuenta de Google)
 *    - Quién puede acceder: Cualquier persona
 * 5. Copia la URL generada y pégala en .env.local como GOOGLE_SHEETS_WEBHOOK_URL
 * 6. Pon el mismo secreto que uses en RSVP_SHARED_SECRET en la constante SECRET abajo
 *
 * COLUMNAS: Fecha/hora | Nombre | Email | Asistencia | Acompañante | Nombre acompañante | Alergias invitado | Alergias acompañante
 * DEDUPLICACIÓN: Si ya existe una fila con el mismo email (col 3), se rechaza con error DUPLICATE_EMAIL.
 */

const SECRET = "TU_SECRETO_AQUI"; // ← mismo valor que RSVP_SHARED_SECRET en .env.local

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.secret !== SECRET) {
      return jsonResponse({ ok: false, error: "Forbidden" });
    }

    if (!data.nombre || !data.email) {
      return jsonResponse({ ok: false, error: "Faltan campos obligatorios" });
    }

    const email = (data.email || "").toLowerCase().trim();
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Crear cabeceras si la hoja está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Fecha y hora",
        "Nombre",
        "Email",
        "Asistencia",
        "Acompañante",
        "Nombre acompañante",
        "Alergias invitado",
        "Alergias acompañante",
      ]);
      const headerRange = sheet.getRange(1, 1, 1, 8);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#000000");
      headerRange.setFontColor("#ffffff");
    }

    // ── Deduplicación por email ──
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const emailCol = sheet.getRange(2, 3, lastRow - 1, 1).getValues();
      const alreadyExists = emailCol.some(function(row) {
        return (row[0] || "").toString().toLowerCase().trim() === email;
      });
      if (alreadyExists) {
        return jsonResponse({ ok: false, error: "DUPLICATE_EMAIL" });
      }
    }

    // Añadir fila
    sheet.appendRow([
      data.timestamp
        ? new Date(data.timestamp).toLocaleString("es-ES", { timeZone: "Europe/Madrid" })
        : new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" }),
      data.nombre || "",
      email,
      data.asistencia || "",
      data.acompanante || "",
      data.nombre_acompanante || "",
      data.alergias_invitado || "",
      data.alergias_acompanante || "",
    ]);

    return jsonResponse({ ok: true });

  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function testDoPost() {
  const mockEvent = {
    postData: {
      contents: JSON.stringify({
        secret: SECRET,
        timestamp: new Date().toISOString(),
        nombre: "Invitado de prueba",
        email: "prueba@ejemplo.com",
        asistencia: "Sí",
        acompanante: "No",
        nombre_acompanante: "",
        alergias_invitado: "Ninguna",
        alergias_acompanante: "",
      }),
    },
  };
  Logger.log(doPost(mockEvent).getContent());
}
