export const sampleDocument = {
  id: 'article-demo-001', revision: 1, components: [
    { id: 'title', role: 'headline', text: 'Una ciudad que apuesta por la movilidad' },
    { id: 'lead', role: 'lead', text: 'Vecinos de un sector ficticio recibío nueva informacíon sobre el proyecto.' },
    { id: 'body', role: 'body', text: 'La propuesta busca mejorar el transporte y fortalecer el el vínculo comunitario.' }
  ]
};
export const samplePage = { edition: 'demo-2026-01-15', folio: 8, medium: 'demo-diario',
  print: 'color', w: 6, h: 8, reservations: [{ x: 0, y: 6, w: 6, h: 2 }], occupied: [] };
export const layouts = [
  { id: 'L-01', name: 'Apertura modular', medium: 'demo-diario', print: 'any', w: 6, h: 8,
    regions: [{ x: 0, y: 0, w: 4, h: 6 }, { x: 4, y: 0, w: 2, h: 6 }] },
  { id: 'L-02', name: 'Dos notas horizontales', medium: 'general', print: 'any', w: 6, h: 8,
    regions: [{ x: 0, y: 0, w: 6, h: 3 }, { x: 0, y: 3, w: 6, h: 3 }] },
  { id: 'L-03', name: 'Página completa', medium: 'general', print: 'any', w: 6, h: 8,
    regions: [{ x: 0, y: 0, w: 6, h: 8 }] },
  { id: 'L-04', name: 'Especial monocromo', medium: 'general', print: 'bw', w: 6, h: 8,
    regions: [{ x: 0, y: 0, w: 6, h: 6 }] }
];
export const sampleState = { conversations: [{ id: 'CONTACTO-01', agent: null, status: 'open' }],
  messages: [{ id: 'EVENTO-01', contactId: 'CONTACTO-01', text: 'Hola, necesito información sobre mi solicitud.' }] };
export const demoEvent = { id: 'EVENTO-02', contactId: 'CONTACTO-01', text: '¿Pueden confirmar el estado?' };
export const sampleCSV = 'Equipo,PJ,Puntos\nNorte,8,18\nSur,8,15\nCentro,8,12\nCosta,8,10';
