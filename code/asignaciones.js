function incidente(p){
 return jobs(p.folio).some(t=>t.label==='Requiere atención'||t.alert)||!!(p.ambiguous||p.overlaps?.length||p.ads.some(a=>a.outside)||p.reason?.startsWith('Revisar geometría')||p.reason?.startsWith('Excepción'))
}
const asignada=p=>jobs(p.folio).some(j=>j.label==='Completada')
const pendiente=p=>p.required&&!asignada(p)
function progreso(pages){
 const count=f=>pages.filter(f).length,required=count(p=>p.required),pending=count(pendiente),done=required-pending
 return '<section class="row progress"><div class="grow"><b>Asignaciones · '+done+' de '+required+' requeridas</b>　'+pending+(pending===1?' pendiente　':' pendientes　')+
 ['Compartida','Publicidad','Diseño','Por clasificar'].map(m=>count(p=>p.mode===m)+' '+(m==='Compartida'?'compartidas':m)).join('　')+'　'+count(incidente)+(count(incidente)===1?' incidencia':' incidencias')+
 (pages.some(p=>p.mode==='Por clasificar')?'<br><strong class="indication">Clasificación pendiente · Verificar antes de cerrar la edición.</strong>':'')+
 '<br><small>Solo asignaciones completadas · La producción editorial se controla por separado.</small></div>'+
 (required?'<progress value="'+done+'" max="'+required+'"></progress>':'')+btn('admin','Administrar edición')+'</section>'
}
function coincide(p,label){
 if(!filter)return true
 if(filter==='Por asignar')return pendiente(p)
 if(filter==='Incidencia')return incidente(p)
 if(filter==='Asignada')return asignada(p)
 if(filter==='Revisar ALS')return p.review
 return filter===label||filter===p.mode
}
