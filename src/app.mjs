import { catalog } from './catalog.mjs';
import { reviewRequest,mockReview,applySuggestion,recommendLayouts,enqueueAssignment,processQueue,ingestEvent,assignConversation,visibleConversations,planBatch,parseCSV } from './logic.mjs';
import { sampleDocument,samplePage,layouts,sampleState,demoEvent,sampleCSV } from './data.mjs';
const $ = s=>document.querySelector(s);
const esc = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pretty=v=>esc(JSON.stringify(v,null,2));
const main=$('#main');
let selectedProject='revisor', catalogFilter='Todos', catalogSearch='';
let doc=structuredClone(sampleDocument), suggestions=[], reviewMessage='', queue=[], chosen='L-01', assignmentMessage='', messageState=structuredClone(sampleState), actor={role:'admin',id:'admin'}, messageStatus='', batch=[], batchStatus='', csv=sampleCSV, table=null, csvStatus='';
const projects=[
 {id:'review', name:'Revisor editorial IA', state:'Producción original', cls:'green', kind:'review', text:'Extracción por componentes, HTTP/JSON, IA y aprobación humana. Bloqueo de cambios ambiguos.'},
 {id:'assignment',name:'Oasis Asignaciones',state:'Piloto original',cls:'yellow',kind:'layout',text:'Recomendación de maquetas, compatibilidad de reservas, cola de trabajo y control de duplicados.'},
 {id:'messaging',name:'Chat Delegador',state:'MVP original',cls:'yellow',kind:'chat',text:'Eventos entrantes, webhooks, roles, asignación de conversaciones y manejo de reintentos.'},
 {id:'operations',name:'OasisPressTools',state:'Producción original',cls:'green',kind:'batch',text:'Preparación de operaciones por edición, fechas y destino; validación y prevención de duplicados.'},
 {id:'data',name:'Datos editoriales y deportivos',state:'Uso / beta original',cls:'green',kind:'table',text:'Importación, validación y transformación de datos tabulares a una salida estructurada.'}
];
function miniature(kind){
 const l='<div class="mini-col"><div class="line yellow"></div><div class="line"></div><div class="line short"></div><div class="line green"></div><div class="line"></div></div>';
 const variants={review:'<div class="mini-col"><div class="line green"></div><div class="line"></div><div class="line green"></div><div class="line short"></div></div>',layout:'<div class="mini-layout"><div></div><div></div><div></div></div>',chat:'<div class="mini-col"><div class="mini-chat">Mensaje recibido</div><div class="mini-chat">Asignado</div></div>',batch:'<div class="mini-col"><div class="line green"></div><div class="line green"></div><div class="line green"></div><div class="line green"></div></div>',table:'<div class="mini-bars"><div></div><div></div><div></div><div></div></div>'};
 return '<div class="mini">'+l+variants[kind]+'</div>';
}
function header(label,title,lead){return '<div class="eyebrow">'+esc(label)+'</div><h1>'+esc(title)+'</h1><p class="lead">'+esc(lead)+'</p>'}
function flow(nodes){return '<div class="flow">'+nodes.map(([title,text])=>'<div class="node"><strong>'+esc(title)+'</strong><small>'+esc(text)+'</small></div>').join('<span class="arrow">→</span>')+'</div>'}
function note(text){return '<div class="footer-note">'+esc(text)+'</div>'}
function overview(){
 return '<section class="hero"><div>'+header('Portafolio técnico','Automatización de procesos e integraciones','Soluciones desarrolladas para transformar operaciones repetitivas en flujos trazables. Aquí se muestran demostraciones independientes de patrones aplicados en mis proyectos reales.')+'</div><div class="hero-status"><strong>Demo funcional</strong>Sin credenciales ni datos reales</div></section>'+
 '<section class="card"><h2>Cómo diseño los flujos</h2>'+flow([['Origen','Usuarios / archivos'],['Validación','Contratos y reglas'],['Motor','Lógica de negocio'],['Integración','API / cola / adaptador'],['Resultado','Registro y control humano']])+'</section>'+
 '<div class="section-label">Demostraciones interactivas</div><section class="projects">'+projects.map(p=>'<article class="project"><div class="preview">'+miniature(p.kind)+'</div><div class="body"><h3>'+p.name+'</h3><p>'+p.text+'</p></div><div class="foot"><span class="pill '+p.cls+'">'+p.state+'</span><button class="linkbtn" data-open="'+p.id+'">Probar demo ↗</button></div></article>').join('')+'</section>'+
 '<section class="card catalog-cta"><div><h2>Explora el ecosistema completo</h2><p class="muted">'+catalog.length+' proyectos y líneas de investigación documentados, con flujos, conexiones y estado real.</p></div><button class="btn" data-open="catalog">Ver todos los proyectos →</button></section>'+
 note('Los estados indican la trayectoria de los proyectos originales, no una certificación de estas demos públicas. El código aquí es representativo, independiente y no se conecta a instalaciones empresariales.');
}
function review(){
 return header('Revisor editorial IA','Revisión con control humano','Simulación del flujo de extracción estructurada, validación local, respuesta de un proveedor de IA y aplicación segura de sugerencias.')+
 '<div class="split"><section class="card"><div class="toolbar"><button class="btn" id="review-run">Revisar documento</button><button class="btn secondary" id="review-edit">Simular edición externa</button><button class="btn secondary" id="review-reset">Restablecer</button></div><div class="document"><small>ARTÍCULO FICTICIO · REVISIÓN '+doc.revision+'</small>'+doc.components.map(c=>c.role==='headline'?'<h3>'+esc(c.text)+'</h3>':'<p>'+esc(c.text)+'</p>').join('')+'</div><p class="status">'+esc(reviewMessage)+'</p><h3>Contrato HTTP/JSON</h3><pre>'+pretty(reviewRequest(doc))+'</pre><a class="code-link" href="src/logic.mjs">Ver lógica →</a></section>'+
 '<section class="card"><h2>Observaciones <span class="pill">'+suggestions.length+'</span></h2>'+(suggestions.length?suggestions.map((s,i)=>'<div class="suggestion"><span class="pill">'+esc(s.category)+'</span><div class="replacement"><del>'+esc(s.before)+'</del> → '+esc(s.after)+'</div><button class="btn" data-apply="'+i+'">Aplicar con validación</button></div>').join(''):'<p class="muted">Ejecuta la revisión para generar sugerencias. El proveedor es simulado; no se efectúan llamadas externas.</p>')+'<h3>Integración original</h3>'+flow([['Documento','Adobe'],['Core','JavaScript / JSX'],['Backend','Apps Script'],['Servicios','OpenAI + Sheets']])+'<p class="subnote">Si el documento cambia o la coincidencia es ambigua, la aplicación se bloquea y solicita una nueva revisión.</p></section></div>';
}
function diagram(layout){
 return '<div class="diagram" aria-label="Maqueta y publicidad">'+layout.regions.map((r,i)=>'<div class="region" style="left:'+(r.x/6*100)+'%;top:'+(r.y/8*100)+'%;width:'+(r.w/6*100)+'%;height:'+(r.h/8*100)+'%">Nota '+(i+1)+'</div>').join('')+'<div class="region reserve" style="left:0;top:75%;width:100%;height:25%">Reserva publicitaria</div></div>';
}
function assignment(){
 const ranked=recommendLayouts(samplePage,layouts);
 return header('Oasis Asignaciones','Motor de recomendaciones','Elige una maqueta compatible con un folio ficticio. El motor respeta geometría, espacio publicitario, variante de impresión y colisiones.')+
 '<div class="split"><section class="card"><div class="toolbar"><span class="pill">Folio 08</span><span class="pill">Color</span><span class="pill yellow">Reserva 25%</span></div><div class="layout-grid">'+ranked.map(l=>'<button class="layout-card '+(l.id===chosen?'selected':'')+'" data-layout="'+l.id+'" '+(!l.compatible?'aria-disabled="true" disabled':'')+'><h3>'+esc(l.name)+'</h3>'+diagram(l)+'<span class="pill '+(l.compatible?'green':'red')+'">'+(l.compatible?'Compatible':esc(l.reasons[0]))+'</span></button>').join('')+'</div></section>'+
 '<section class="card"><h2>Cola de asignaciones</h2><label for="journalist">Responsable</label><select id="journalist"><option>Periodista A (demo)</option><option>Periodista B (demo)</option></select><div class="toolbar field"><button class="btn" id="enqueue">Generar asignación</button><button class="btn secondary" id="process">Procesar cola</button><button class="btn secondary" id="queue-reset">Restablecer</button></div><p class="status">'+esc(assignmentMessage)+'</p><div class="table-wrap"><table><thead><tr><th>Maqueta</th><th>Responsable</th><th>Estado</th></tr></thead><tbody>'+queue.map(q=>'<tr><td>'+esc(q.layoutId)+'</td><td>'+esc(q.journalist)+'</td><td><span class="pill '+(q.status==='ready'?'green':'yellow')+'">'+(q.status==='ready'?'Lista':'En cola')+'</span></td></tr>').join('')+'</tbody></table></div><h3 class="field">Conexión de sistemas</h3>'+flow([['Plano','Reservas'],['Catálogo','Metadatos'],['Motor','Compatibilidad'],['Cola','Generación']])+'<p class="subnote">La generación final de archivos Adobe no se ejecuta en esta demo; el estado Lista representa una transición simulada.</p><a class="code-link" href="src/logic.mjs">Ver motor y control de duplicados →</a></section></div>';
}
function messaging(){
 const allowed=visibleConversations(messageState,actor);
 const messages=messageState.messages.filter(m=>allowed.some(c=>c.id===m.contactId));
 return header('Chat Delegador','Mensajería, eventos y acceso','Simula un evento entrante y su reintento. Asigna la conversación a un agente y controla qué puede consultar cada perfil.')+
 '<div class="split"><section class="card"><div class="toolbar"><button class="btn" id="event">Recibir evento</button><button class="btn secondary" id="assign">Asignar al agente 01</button><button class="btn secondary" id="message-reset">Restablecer</button></div><label for="actor">Perfil de visualización</label><select id="actor"><option value="admin" '+(actor.role==='admin'?'selected':'')+'>Administrador</option><option value="agent-1" '+(actor.id==='agent-1'?'selected':'')+'>Agente 01</option><option value="agent-2" '+(actor.id==='agent-2'?'selected':'')+'>Agente 02</option></select><p class="status">'+esc(messageStatus)+'</p><h2>Conversaciones visibles <span class="pill">'+allowed.length+'</span></h2>'+messages.map(m=>'<div class="chat-msg">'+esc(m.text)+'<small>'+esc(m.id)+' · '+esc(m.contactId)+'</small></div>').join('')+(!messages.length?'<p class="muted">No hay conversaciones autorizadas para este agente.</p>':'')+'</section><section class="card"><h2>Recepción y persistencia</h2>'+flow([['Proveedor','Webhook'],['Servidor','Firma HMAC'],['Motor','Idempotencia'],['Estado','Acceso por rol']])+'<h3 class="field">Payload simulado</h3><pre>'+pretty(demoEvent)+'</pre><p class="subnote">La firma se valida en el ejemplo Node.js del repositorio. La interfaz usa eventos locales; no accede a WhatsApp ni a una base de datos real.</p><a class="code-link" href="src/webhook.mjs">Ver verificación de firma →</a></section></div>';
}
function operations(){
 return header('OasisPressTools','Preparación segura de ediciones','Entrada validada, destinos relativos y previsualización. No escribe archivos empresariales ni ejecuta operaciones de Adobe.')+
 '<div class="split"><section class="card"><div class="twofields"><div><label for="date">Fecha de edición</label><input type="date" id="date" value="2026-01-15"></div><div><label for="medium">Publicación</label><select id="medium"><option value="demo-diario">Diario ficticio</option><option value="demo-regional">Regional ficticio</option></select></div></div><div class="field"><label for="folios">Folios (separados por comas)</label><input class="input" id="folios" value="1, 2, 3, 4, 5, 6"></div><div class="toolbar field"><button class="btn" id="batch-run">Previsualizar lote</button><button class="btn secondary" id="batch-duplicate">Simular duplicado</button></div><p class="status">'+esc(batchStatus)+'</p><table><thead><tr><th>Destino lógico</th><th>Acción</th><th>Estado</th></tr></thead><tbody>'+batch.map(r=>'<tr><td>'+esc(r.id)+'</td><td>Preparar</td><td class="muted">Vista previa</td></tr>').join('')+'</tbody></table></section><section class="card"><h2>Control de operación</h2>'+flow([['Entrada','Fecha / medio'],['Reglas','Validación'],['Plan','Destinos'],['Salida','Vista previa']])+'<p class="subnote">La planificación es pura y no modifica archivos. La operación real requeriría un adaptador autorizado, gestión de bloqueos y respaldo.</p><pre>'+pretty(batch)+'</pre><a class="code-link" href="src/logic.mjs">Ver planificación por lotes →</a></section></div>';
}
function data(){
 return header('Oasis Deportes / Illustrator Tools','Transformación de datos estructurados','Convierte un CSV ficticio en un objeto JSON y una tabla. Valida el número de columnas y los campos entre comillas.')+
 '<div class="split"><section class="card"><label for="csv">Fuente CSV</label><textarea id="csv">'+esc(csv)+'</textarea><div class="toolbar field"><button class="btn" id="csv-run">Generar tabla</button><button class="btn secondary" id="csv-reset">Restablecer ejemplo</button></div><p class="status">'+esc(csvStatus)+'</p>'+(table?'<table><thead><tr>'+table.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'')+'</section><section class="card"><h2>Salida estructurada</h2>'+flow([['CSV','Entrada'],['Parser','Validación'],['JSON','Filas / campos'],['Adaptador','Tabla editable']])+'<pre>'+pretty(table??{headers:[],rows:[]})+'</pre><p class="subnote">En el trabajo original, una representación estructurada se convierte a objetos y texto editable mediante un adaptador de Adobe. Aquí se muestra el resultado sin copiar el motor institucional.</p></section></div>';
}

function catalogView(){
 const groups=['Todos',...new Set(catalog.map(x=>x.group))];
 const filtered=catalog.filter(x=>(catalogFilter==='Todos'||x.group===catalogFilter)&&[x.name,x.summary,x.stack].join(' ').toLowerCase().includes(catalogSearch.toLowerCase()));
 const active=filtered.find(x=>x.id===selectedProject)||filtered[0];
 return header('Inventario técnico','Todos los proyectos','Inventario completo de repositorios vinculados y líneas de investigación complementarias. Las fichas muestran el problema, el flujo previsto o implementado y las tecnologías, sin revelar código interno ni datos sensibles.')+
 '<div class="toolbar"><input class="input catalog-search" id="catalog-search" value="'+esc(catalogSearch)+'" placeholder="Buscar proyecto, tecnología o proceso" aria-label="Buscar proyectos"><select id="catalog-filter" aria-label="Categoría">'+groups.map(g=>'<option'+(g===catalogFilter?' selected':'')+'>'+esc(g)+'</option>').join('')+'</select><span class="pill">'+filtered.length+' proyectos</span></div>'+
 '<div class="catalog-split"><section class="project-list card" aria-label="Lista de proyectos">'+filtered.map(p=>'<button class="catalog-item '+(active?.id===p.id?'selected':'')+'" data-project="'+esc(p.id)+'"><b>'+esc(p.name)+'</b><small>'+esc(p.group)+' · '+esc(p.status)+'</small></button>').join('')+'</section>'+
 '<section class="card detail">'+(active?'<span class="pill yellow">'+esc(active.status)+'</span><h2 class="field">'+esc(active.name)+'</h2><p class="muted">'+esc(active.summary)+'</p><h3 class="field">Tecnologías</h3><p>'+esc(active.stack)+'</p><h3 class="field">Conexiones y flujo</h3>'+flow(active.steps.map((x,i)=>[x,['Origen','Transformación','Control','Resultado'][i]]))+'<h3 class="field">Contrato representativo</h3><pre>'+pretty({project:active.id,source:'demo',workflow:active.steps.map((step,i)=>({stage:i+1,action:step})),state:'preview'})+'</pre>'+(active.demo?'<button class="btn" data-open="'+active.demo+'">Probar patrón de automatización →</button>':'<p class="subnote">Ficha de arquitectura y lógica. No se incluye una aplicación funcional independiente en esta primera entrega.</p>')+(active.publicUrl?'<p><a href="'+active.publicUrl+'">Ver código público original ↗</a></p>':''):'<p class="muted">No se encontraron proyectos.</p>')+'</section></div>'+note('Inventario al momento de publicación. Los estados diferencian trabajo en producción, prototipos, especificaciones y líneas de investigación; las fichas no revelan ubicaciones, IDs de cuentas ni información de terceros.');
}

const views={overview,catalog:catalogView,review,assignment,messaging,operations,data};
function render(page=location.hash.slice(1)||'overview'){
 if(!views[page]) page='overview';
 main.innerHTML=views[page]();
 // Geometric preview uses runtime style attributes only on numeric synthetic geometry.
 document.querySelectorAll('.nav').forEach(n=>{n.classList.toggle('active',n.dataset.page===page);n.setAttribute('aria-current',n.dataset.page===page?'page':'false')});
 bind(page);
}
function bind(page){
 const on=(id,fn)=>{const e=$(id);if(e)e.addEventListener('click',fn)};
 const go=p=>{if(location.hash==='#'+p)render(p);else location.hash=p};
 document.querySelectorAll('[data-open]').forEach(e=>e.addEventListener('click',()=>go(e.dataset.open)));
 if(page==='catalog'){
  const search=$('#catalog-search'), filter=$('#catalog-filter');
  search.addEventListener('change',e=>{catalogSearch=e.target.value;render(page)});
  search.addEventListener('keydown',e=>{if(e.key==='Enter'){catalogSearch=e.target.value;render(page)}});
  filter.addEventListener('change',e=>{catalogFilter=e.target.value;render(page)});
  document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{selectedProject=b.dataset.project;render(page)}));
 }
 if(page==='review'){
  on('#review-run',()=>{suggestions=mockReview(reviewRequest(doc));reviewMessage=suggestions.length+' observaciones generadas por el adaptador simulado.';render(page)});
  on('#review-reset',()=>{doc=structuredClone(sampleDocument);suggestions=[];reviewMessage='Documento restablecido.';render(page)});
  on('#review-edit',()=>{doc={...doc,revision:doc.revision+1};reviewMessage='Revisión del documento modificada; las sugerencias anteriores quedaron obsoletas.';render(page)});
  document.querySelectorAll('[data-apply]').forEach(b=>b.addEventListener('click',()=>{
   try {doc=applySuggestion(doc,suggestions[Number(b.dataset.apply)]);suggestions=mockReview(reviewRequest(doc));reviewMessage='Cambio aplicado y nueva revisión generada.';}catch(e){reviewMessage=e.message;}render(page)
  }));
 }
 if(page==='assignment'){
  document.querySelectorAll('[data-layout]:not(:disabled)').forEach(b=>b.addEventListener('click',()=>{chosen=b.dataset.layout;render(page)}));
  on('#enqueue',()=>{try{queue=enqueueAssignment(queue,samplePage,layouts.find(l=>l.id===chosen),$('#journalist').value);assignmentMessage='Solicitud registrada.';}catch(e){assignmentMessage=e.message}render(page)});
  on('#process',()=>{queue=processQueue(queue);assignmentMessage='Cola procesada (simulación).';render(page)});
  on('#queue-reset',()=>{queue=[];assignmentMessage='Cola restablecida.';render(page)});
 }
 if(page==='messaging'){
  on('#event',()=>{const r=ingestEvent(messageState,demoEvent);messageState=r.state;messageStatus=r.duplicate?'Reintento detectado: no se insertó un duplicado.':'Evento registrado.';render(page)});
  on('#assign',()=>{try{messageState=assignConversation(messageState,actor,'CONTACTO-01','agent-1');messageStatus='Conversación asignada al agente 01.'}catch(e){messageStatus=e.message}render(page)});
  $('#actor').addEventListener('change',e=>{actor=e.target.value==='admin'?{role:'admin',id:'admin'}:{role:'agent',id:e.target.value};render(page)});
  on('#message-reset',()=>{messageState=structuredClone(sampleState);actor={role:'admin',id:'admin'};messageStatus='Estado restablecido.';render(page)});
 }
 if(page==='operations'){
  const run=(duplicate=false)=>{const date=$('#date').value,medium=$('#medium').value,value=$('#folios').value;try{const folios=duplicate?[1,1]:value.split(',').map(x=>Number(x.trim()));batch=planBatch({date,medium,folios});batchStatus=batch.length+' operaciones validadas; ningún archivo fue modificado.'}catch(e){batch=[];batchStatus=e.message}render(page);$('#date').value=date;$('#medium').value=medium;$('#folios').value=value};
  on('#batch-run',()=>run());on('#batch-duplicate',()=>run(true));
 }
 if(page==='data'){
  on('#csv-run',()=>{csv=$('#csv').value;try{table=parseCSV(csv);csvStatus=table.rows.length+' registros validados.';}catch(e){table=null;csvStatus=e.message}render(page)});
  on('#csv-reset',()=>{csv=sampleCSV;table=parseCSV(csv);csvStatus='Ejemplo restablecido.';render(page)});
 }
}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>{location.hash=b.dataset.page;}));
window.addEventListener('hashchange',()=>render());
render();
