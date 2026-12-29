import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { reviewRequest, mockReview, applySuggestion, recommendLayouts, enqueueAssignment,
  processQueue, ingestEvent, assignConversation, visibleConversations, planBatch, parseCSV } from '../src/logic.mjs';
import { verifyWebhook, handleWebhook } from '../src/webhook.mjs';
import { sampleDocument, samplePage, layouts, sampleState, demoEvent, sampleCSV } from '../src/data.mjs';
test('review builds structured payload and returns mock suggestions', () => {
  assert.equal(mockReview(reviewRequest(sampleDocument)).length,3);
});
test('rejects incomplete document and overflowing component', () => {
  assert.throws(()=>reviewRequest({...sampleDocument,components:[]}), /obligatorios/);
  assert.throws(()=>reviewRequest({...sampleDocument,components:sampleDocument.components.map(c=>({...c,overflow:true}))}), /desbordado/);
});
test('applies exact suggestion without altering original', () => {
  const suggestion=mockReview(reviewRequest(sampleDocument))[0];
  const result=applySuggestion(sampleDocument,suggestion);
  assert.equal(result.revision,2);
  assert.ok(result.components[1].text.includes('información'));
  assert.ok(sampleDocument.components[1].text.includes('informacíon'));
});
test('rejects stale and ambiguous suggestions', () => {
  const suggestion=mockReview(reviewRequest(sampleDocument))[0];
  assert.throws(()=>applySuggestion({...sampleDocument,revision:2},suggestion),/cambió/);
  const collision={...sampleDocument,components:sampleDocument.components.map(c=>c.id===suggestion.componentId?{...c,text:'informacíon informacíon'}:c)};
  assert.throws(()=>applySuggestion(collision,suggestion),/ambigua/);
});
test('layout selection rejects advertising collision and wrong print', () => {
  const ranks=recommendLayouts(samplePage,layouts);
  assert.equal(ranks.filter(x=>x.compatible).length,2);
  assert.ok(ranks.find(x=>x.id==='L-03').reasons.includes('Invade publicidad'));
  assert.ok(ranks.find(x=>x.id==='L-04').reasons.includes('Variante de impresión'));
});
test('queue blocks duplicates, competing regions, incompatible layouts', () => {
  const q=enqueueAssignment([],samplePage,layouts[0],'A');
  assert.throws(()=>enqueueAssignment(q,samplePage,layouts[0],'B'), /duplicada/);
  assert.throws(()=>enqueueAssignment(q,samplePage,layouts[1],'B'), /ocupa/);
  assert.throws(()=>enqueueAssignment([],samplePage,layouts[2],'B'), /incompatible/);
  assert.equal(processQueue(q)[0].status,'ready');
});
test('message delivery is idempotent', () => {
  const first=ingestEvent(sampleState,demoEvent);
  const duplicate=ingestEvent(first.state,demoEvent);
  assert.equal(duplicate.duplicate,true);
  assert.equal(duplicate.state.messages.length,2);
});
test('agent cannot assign and sees only assigned conversations', () => {
  const actor={id:'agent-1',role:'agent'};
  assert.deepEqual(visibleConversations(sampleState,actor),[]);
  assert.throws(()=>assignConversation(sampleState,actor,'CONTACTO-01','agent-1'),/administración/);
  const assigned=assignConversation(sampleState,{role:'admin'},'CONTACTO-01','agent-1');
  assert.equal(visibleConversations(assigned,actor).length,1);
  assert.equal(visibleConversations(assigned,{id:'other',role:'agent'}).length,0);
});
test('webhook checks signature and deduplicates simulated retries', () => {
  const secret=randomBytes(32).toString('hex');
  const raw=Buffer.from(JSON.stringify(demoEvent));
  const signature='sha256='+createHmac('sha256',secret).update(raw).digest('hex');
  assert.equal(verifyWebhook(raw,signature,secret),true);
  assert.equal(handleWebhook({raw,signature:'sha256='+'0'.repeat(64),secret,state:sampleState}).status,401);
  const first=handleWebhook({raw,signature,secret,state:sampleState});
  const second=handleWebhook({raw,signature,secret,state:first.state});
  assert.equal(second.duplicate,true);
});
test('batch validates publication, date and duplicates', () => {
  assert.equal(planBatch({date:'2026-01-15',medium:'demo-diario',folios:[1,2]}).length,2);
  assert.throws(()=>planBatch({date:'2026-02-31',medium:'demo-diario',folios:[1]}), /inexistente/);
  assert.throws(()=>planBatch({date:'2026-01-15',medium:'unknown',folios:[1]}),/autorizada/);
  assert.throws(()=>planBatch({date:'2026-01-15',medium:'demo-diario',folios:[1,1]}),/duplicados/);
});
test('CSV parser supports quoting and validates shape', () => {
  assert.equal(parseCSV(sampleCSV).rows.length,4);
  assert.deepEqual(parseCSV('x,y\n"hola, mundo","a""b"').rows,[['hola, mundo','a"b']]);
  assert.throws(()=>parseCSV('x,y\n1'), /inconsistentes/);
});
