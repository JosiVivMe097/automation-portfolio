// Public, independently implemented demonstrations. All records are synthetic.
export function reviewRequest(document) {
  if (!document?.id || !Number.isInteger(document.revision)) throw Error('Documento inválido');
  const required = ['headline', 'body'];
  const components = document.components ?? [];
  if (required.some(role => !components.some(c => c.role === role && c.text.trim())))
    throw Error('Faltan campos editoriales obligatorios');
  if (components.some(c => c.overflow)) throw Error('Hay texto desbordado; revisar antes de enviar');
  return { documentId: document.id, revision: document.revision,
    components: components.map(({ id, role, text }) => ({ id, role, text })) };
}

// Mock provider adapter: returns the same shape an HTTP/JSON service could return.
export function mockReview(request) {
  const rules = [['informacíon', 'información'], ['recibío', 'recibió'], ['el el', 'el']];
  return request.components.flatMap(c => rules.flatMap(([before, after]) => {
    if (!c.text.includes(before)) return [];
    return [{ documentId: request.documentId, revision: request.revision,
      componentId: c.id, before, after, category: 'Ortografía', status: 'pending' }];
  }));
}
export function applySuggestion(doc, suggestion) {
  if (doc.id !== suggestion.documentId || doc.revision !== suggestion.revision)
    throw Error('El documento cambió; genera una revisión nueva');
  const component = doc.components.find(c => c.id === suggestion.componentId);
  if (!component) throw Error('El componente original no existe');
  const first = component.text.indexOf(suggestion.before);
  if (first < 0 || component.text.indexOf(suggestion.before, first + 1) >= 0)
    throw Error('Coincidencia inexistente o ambigua; requiere revisión manual');
  return { ...doc, revision: doc.revision + 1, components: doc.components.map(c =>
    c.id === component.id ? { ...c, text: c.text.replace(suggestion.before, suggestion.after) } : c) };
}

export const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x &&
  a.y < b.y + b.h && a.y + a.h > b.y;
const inside = (r, page) => r.x >= 0 && r.y >= 0 && r.w > 0 && r.h > 0 &&
  r.x + r.w <= page.w && r.y + r.h <= page.h;

export function recommendLayouts(page, layouts) {
  return layouts.map(layout => {
    const reasons = [];
    if (page.w !== layout.w || page.h !== layout.h) reasons.push('Dimensiones incompatibles');
    if (layout.medium !== page.medium && layout.medium !== 'general') reasons.push('Medio incompatible');
    if (layout.print !== 'any' && layout.print !== page.print) reasons.push('Variante de impresión');
    if (layout.regions.some(r => !inside(r, page))) reasons.push('Región fuera de página');
    if (layout.regions.some(r => page.reservations.some(ad => overlaps(r, ad)))) reasons.push('Invade publicidad');
    if (layout.regions.some((r, i) => layout.regions.slice(i + 1).some(other => overlaps(r, other))))
      reasons.push('Regiones superpuestas');
    if (layout.regions.some(r => (page.occupied ?? []).some(o => overlaps(r, o)))) reasons.push('Espacio ocupado');
    return { ...layout, reasons, compatible: reasons.length === 0 };
  }).sort((a, b) => Number(b.compatible) - Number(a.compatible) ||
    Number(b.medium === page.medium) - Number(a.medium === page.medium) || a.id.localeCompare(b.id));
}

export function enqueueAssignment(queue, page, layout, journalist) {
  if (!journalist?.trim()) throw Error('Selecciona un responsable');
  if (!recommendLayouts(page, [layout])[0].compatible) throw Error('Maqueta incompatible');
  const key = [page.edition, page.folio, layout.id].map(encodeURIComponent).join('/');
  if (queue.some(job => job.key === key)) throw Error('Solicitud duplicada');
  if (queue.some(job => job.edition === page.edition && job.folio === page.folio &&
      job.status !== 'failed' && job.regions.some(a => layout.regions.some(b => overlaps(a, b)))))
    throw Error('Otro encargo ya ocupa este espacio');
  return [...queue, { key, edition: page.edition, folio: page.folio, layoutId: layout.id,
    regions: layout.regions, journalist, status: 'queued' }];
}
export function processQueue(queue) {
  return queue.map(job => job.status === 'queued' ? { ...job, status: 'ready' } : job);
}

export function ingestEvent(state, event) {
  if (!event?.id || !event.contactId || typeof event.text !== 'string') throw Error('Evento inválido');
  if (state.messages.some(m => m.id === event.id)) return { state, duplicate: true };
  const conversations = state.conversations.some(c => c.id === event.contactId)
    ? state.conversations : [...state.conversations, { id: event.contactId, agent: null, status: 'open' }];
  return { state: { conversations, messages: [...state.messages, { ...event }] }, duplicate: false };
}
export function assignConversation(state, actor, conversationId, agent) {
  if (actor.role !== 'admin') throw Error('Solo administración puede asignar conversaciones');
  if (!state.conversations.some(c => c.id === conversationId)) throw Error('Conversación inexistente');
  return { ...state, conversations: state.conversations.map(c =>
    c.id === conversationId ? { ...c, agent } : c) };
}
export function visibleConversations(state, actor) {
  return state.conversations.filter(c => actor.role === 'admin' || c.agent === actor.id);
}

export function planBatch({ date, medium, folios }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw Error('Fecha inválida');
  const parsed = new Date(date + 'T00:00:00Z');
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date)
    throw Error('Fecha inexistente');
  if (!['demo-diario', 'demo-regional'].includes(medium)) throw Error('Publicación no autorizada');
  if (!folios.length || folios.some(n => !Number.isInteger(n) || n < 1 || n > 100))
    throw Error('Folios inválidos');
  if (new Set(folios).size !== folios.length) throw Error('Folios duplicados');
  return folios.map(n => ({ id: `${medium}/${date}/p${String(n).padStart(2, '0')}`,
    action: 'prepare-page', status: 'preview' }));
}

export function parseCSV(csv) {
  // Intentionally small demo parser: supports quoted fields and escaped quotes.
  const rows = []; let row = [], field = '', quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (c === '"') {
      if (quoted && csv[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (c === ',' && !quoted) { row.push(field); field = ''; }
    else if (c === '\n' && !quoted) { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (quoted) throw Error('Campo entre comillas sin cerrar');
  if (field || row.length) { row.push(field); rows.push(row); }
  if (rows.length < 2 || rows[0].some(h => !h.trim()) || rows.some(r => r.length !== rows[0].length))
    throw Error('Datos tabulares incompletos o columnas inconsistentes');
  return { headers: rows[0], rows: rows.slice(1) };
}
