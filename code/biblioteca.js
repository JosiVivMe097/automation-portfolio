function renderOverlays(){
 $('boxes').replaceChildren();$('objects').replaceChildren();$('cutline').hidden=true;
 if(layers)for(const u of page.regiones){
 if(objectMode&&u.id!==selected)continue;
 const el=place(document.createElement('div'),u.caja),active=u.id===selected;
 el.className='unit'+(active?' active':'');el.dataset.id=u.id;el.style.setProperty('--ink',color(u.rol));
 const label=document.createElement('span');label.textContent=(u.formato||'?')+' · '+small(u.rol);el.append(label);
 if(active&&tool==='pointer'&&!locked()&&!objectMode)for(const dir of ['nw','n','ne','e','se','s','sw','w']){
 const h=document.createElement('i');h.className='handle '+dir;h.dataset.dir=dir;el.append(h)}
 $('boxes').append(el)
 }
 if(objectMode)renderObjects()
}
