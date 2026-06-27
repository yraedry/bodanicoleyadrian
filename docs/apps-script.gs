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
 * COLUMNAS: Fecha/hora | Nombre | Email | Asistencia | Alergias invitado | Nº acompañantes | Acompañantes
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
        "Alergias invitado",
        "Nº acompañantes",
        "Acompañantes",
      ]);
      const headerRange = sheet.getRange(1, 1, 1, 7);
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
      data.alergias_invitado || "",
      data.acompanantes_count || 0,
      data.acompanantes_texto || "",
    ]);

    // ── Notificación por email ──
    var valorAsistencia = data.asistencia || "";
    var asiste = valorAsistencia === "Sí" || valorAsistencia === "si" || valorAsistencia.toLowerCase() === "si" || valorAsistencia.toLowerCase() === "sí";
    var numAcomp = data.acompanantes_count || 0;
    var textoAcomp = data.acompanantes_texto || "";

    var lineas = [
      "Nueva respuesta en la web de la boda.",
      "",
      "Nombre: " + data.nombre,
      "Email: " + email,
      "Asistencia: " + (asiste ? "✓ Asistirá" : "✗ No podrá ir"),
    ];
    if (asiste) {
      lineas.push("Alergias (invitado): " + (data.alergias_invitado || "ninguna"));
      lineas.push("Acompañantes (" + numAcomp + "): " + (textoAcomp || "ninguno"));
    }
    lineas.push("");
    lineas.push("Ver hoja: https://docs.google.com/spreadsheets/d/1umpKKnyUk8LgEr-3vQ_o44hvc6N3XHX_gWenBNmgY2s/edit");

    // Enviamos el email con log en la hoja para diagnóstico
    var logSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Logs");
    if (!logSheet) {
      logSheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Logs");
    }
    try {
      MailApp.sendEmail({
        to: "adrianns93@gmail.com",
        subject: (asiste ? "✓ Confirmación" : "✗ No asiste") + " — " + data.nombre,
        body: lineas.join("\n"),
      });
      logSheet.appendRow([new Date(), "OK", "asistencia=[" + valorAsistencia + "] acompanantes=" + numAcomp]);
    } catch (mailErr) {
      logSheet.appendRow([new Date(), "ERROR", mailErr.toString()]);
    }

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

function sendPendingEmails() {
  var props = PropertiesService.getScriptProperties().getProperties();
  var triggers = ScriptApp.getProjectTriggers();

  Object.keys(props).forEach(function(key) {
    if (!key.startsWith("pending_email_")) return;
    try {
      var payload = JSON.parse(props[key]);
      MailApp.sendEmail({
        to: "adrianns93@gmail.com",
        subject: payload.subject,
        body: payload.body,
      });
    } catch (e) {
      Logger.log("Error enviando email: " + e.toString());
    }
    PropertiesService.getScriptProperties().deleteProperty(key);
  });

  // Eliminar triggers de un solo uso que ya se ejecutaron
  triggers.forEach(function(t) {
    if (t.getHandlerFunction() === "sendPendingEmails") {
      ScriptApp.deleteTrigger(t);
    }
  });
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
        alergias_invitado: "Ninguna",
        acompanantes_count: 2,
        acompanantes_texto: "Lucía (alergias: gluten); Marco",
      }),
    },
  };
  Logger.log(doPost(mockEvent).getContent());
}
