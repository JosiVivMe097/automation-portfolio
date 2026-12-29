export const POST = route(async (req) => {
  const raw = await req.text();
  if (raw.length > 1024 * 1024)
    throw new HttpError(413, "Payload demasiado grande.");
  if (
    !validSignature(
      raw,
      req.headers.get("x-hub-signature-256"),
      env("META_APP_SECRET"),
    )
  )
    throw new HttpError(401, "Firma inválida.");
  let values;
  try {
    values = parseWebhook(
      JSON.parse(raw),
      env("WHATSAPP_PHONE_NUMBER_ID"),
      env("WHATSAPP_WABA_ID"),
    );
  } catch {
    throw new HttpError(400, "Webhook inválido.");
  }
  const db = adminDb();
  for (const value of values) {
    for (const m of value.messages ?? []) {
      const { error } = await db.rpc("ingest_message", {
        wamid: m.id,
        sender: m.from,
        display:
          value.contacts?.find((c) => c.wa_id === m.from)?.profile.name ??
          m.from,
        kind: m.type,
        body_text:
          m.text?.body ??
          `[Mensaje ${m.type}: este MVP admite respuestas de texto]`,
        received_at: new Date(Number(m.timestamp) * 1000).toISOString(),
      });
      dbError(error);
    }
    for (const s of value.statuses ?? []) {
      const { error } = await db.rpc("record_status", {
        wamid: s.id,
        new_status: s.status,
        event_at: new Date(Number(s.timestamp) * 1000).toISOString(),
      });
      dbError(error);
    }
  }
  return Response.json({ ok: true });
});

