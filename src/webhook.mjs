// Server-side example; never place signing secrets in the browser or repository.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { ingestEvent } from './logic.mjs';
export function verifyWebhook(raw, signature, secret) {
  if (typeof secret !== 'string' || !secret) throw Error('Credencial de servidor no configurada');
  if (!Buffer.isBuffer(raw) || raw.length > 1024 * 1024 || !/^sha256=[a-f0-9]{64}$/i.test(signature ?? ''))
    return false;
  const expected = createHmac('sha256', secret).update(raw).digest();
  return timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'));
}
export function handleWebhook({ raw, signature, secret, state }) {
  if (!verifyWebhook(raw, signature, secret)) return { status: 401, state };
  try {
    const result = ingestEvent(state, JSON.parse(raw.toString('utf8')));
    return { status: 200, ...result };
  } catch {
    return { status: 400, state };
  }
}
// The input event contract here is simplified. A real Meta integration needs
// its official payload parser, server-side authorization and persistent DB uniqueness.
