function drawMask(mask){
 const root=node('div',null,'mask');root.style.gridTemplateColumns='repeat(6,1fr)';root.style.gridTemplateRows='repeat(8,1fr)'
 mask.split('/').forEach((s,y)=>[...s].forEach((v,x)=>{let a=node('i',null,v==='#'?'filled':'');a.style.gridArea=(y+1)+'/'+(x+1);root.append(a)}));return root
}
