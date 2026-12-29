const $=id=>document.getElementById(id), t=(id,s)=>{if($(id))$(id).textContent=s};
const names={ED:'EL DIARIO',CN:'CENTRO',LM:'LA MAREA'};
$('edition-date').value='30/12/2026'; t('led-date','30 DIC 2026');
OasisState.set({workingDate:'30/12/2026',contextStatus:'ready',editionCreated:false,statusMain:'LISTO'});
OasisState.subscribe(s=>{t('led-medium',names[s.medium]);t('led-edition',s.editionCreated?'EDICIÓN CREADA':'EDICIÓN NO CREADA');t('led-status',s.statusMain);t('led-pages',s.editionCreated?(s.medium==='ED'?'36 PÁG.':'12 PÁG.'):'—');$('adjust-edition').disabled=!s.editionCreated});
document.querySelectorAll('[data-medium]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-medium]').forEach(x=>{x.classList.toggle('is-active',x===b);x.setAttribute('aria-pressed',String(x===b))});$('medium-switch').dataset.value=b.dataset.medium;t('medium-thumb-content',b.dataset.medium);OasisState.set({medium:b.dataset.medium,editionCreated:false,statusMain:'LISTO'})});
$('theme-toggle').onclick=()=>document.body.classList.toggle('theme-dark');
document.querySelectorAll('[data-action]').forEach(b=>{b.onclick=()=>{const name=b.querySelector('.card-name')?.textContent||b.title||'Operación';if(b.dataset.action==='crearEdicion')OasisState.set({editionCreated:true,statusMain:'LISTO'});else OasisState.set({statusMain:'VISTA DEMO'});const detail=$('led-detail');detail.hidden=false;detail.textContent=name+' · demostración sin operaciones Adobe.'}});
