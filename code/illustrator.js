function fail(s){throw new Error(s);}
function parseDelimited(s,sep){s=s.replace(/^\uFEFF/,'');var rows=[],r=[],v='',quoted=false;for(var i=0;i<s.length;i++){var c=s.charAt(i);if(quoted){if(c==='"'){if(s.charAt(i+1)==='"'){v+='"';i++;}else quoted=false;}else v+=c;}else if(c==='"'&&v==='')quoted=true;else if(c===sep){r.push(v);v='';}else if(c==='\r'||c==='\n'){if(c==='\r'&&s.charAt(i+1)==='\n')i++;r.push(v);rows.push(r);r=[];v='';}else v+=c;}if(quoted)fail('Comillas sin cerrar');if(v!==''||r.length){r.push(v);rows.push(r);}return rows;}
function nonempty(r){var n=0;for(var i=0;i<r.length;i++)if(String(r[i]||'').replace(/\s/g,''))n++;return n;}
function blocks(rows,name){var out=[],block=[];function flush(){if(!block.length)return;var title=name||'';if(nonempty(block[0])===1&&block.length>1){for(var j=0;j<block[0].length;j++)if(block[0][j]){title=block[0][j];break;}block.shift();}if(block.length<2)fail('Bloque sin encabezado y datos: '+title);var width=0,i,k;for(i=0;i<block.length;i++)width=Math.max(width,block[i].length);var keep=[];for(k=0;k<width;k++){for(i=0;i<block.length;i++)if(String(block[i][k]||'')!==''){keep.push(k);break;}}if(keep.length<2||keep.length>4)fail('Se requieren 2 a 4 columnas con contenido: '+title);var clean=[];for(i=0;i<block.length;i++){var row=[];for(k=0;k<keep.length;k++)row.push(String(block[i][keep[k]]==null?'':block[i][keep[k]]));clean.push(row);}var t={title:title,headers:clean.shift(),rows:clean,totalRows:[]};for(i=0;i<clean.length;i++)if(/^(total|subtotal)$/i.test(clean[i][0].replace(/^\s+|\s+$/g,'')))t.totalRows.push(i);out.push(t);block=[];}
for(var i=0;i<rows.length;i++){if(nonempty(rows[i]))block.push(rows[i]);else flush();}flush();return out;}
function validate(o){if(!o||o.schemaVersion!==1||!Array.isArray(o.tables)||!o.tables.length||o.tables.length>30)fail('JSON sin tablas válidas (máximo 30)');for(var i=0;i<o.tables.length;i++){var t=o.tables[i];if(!t||typeof t.title!=='string'||!Array.isArray(t.headers)||t.headers.length<2||t.headers.length>4||!Array.isArray(t.rows)||!t.rows.length||t.rows.length>500)fail('Tabla '+(i+1)+' inválida: 2–4 columnas, 1–500 filas.');var a=[t.headers].concat(t.rows);for(var j=0;j<a.length;j++){if(!Array.isArray(a[j])||a[j].length!==t.headers.length)fail('Fila irregular en tabla '+(i+1));for(var k=0;k<a[j].length;k++)if(typeof a[j][k]!=='string'||a[j][k].length>1000)fail('Todas las celdas deben ser texto (máx. 1000 caracteres).');}if(!Array.isArray(t.totalRows))t.totalRows=[];for(j=0;j<t.totalRows.length;j++)if(typeof t.totalRows[j]!=='number'||t.totalRows[j]%1||t.totalRows[j]<0||t.totalRows[j]>=t.rows.length)fail('Índice de total inválido');}if(!Array.isArray(o.warnings))o.warnings=[];return o;}
function delimiter(text, ext) {
    if (ext === 'tsv') return '\t';
    var tally = {',':0, ';':0};
    var found = {',':false, ';':false};
    var quoted = false;
    var rows = 0;
    for (var i = 0; i <= text.length && rows < 12; i++) {
        var c = text.charAt(i);
        if (c === '"') {
            if (quoted && text.charAt(i + 1) === '"') i++;
            else quoted = !quoted;
        } else if (!quoted) {
            if (c === '\t' && ext === 'txt') return '\t';
            if (c === ',' || c === ';') found[c] = true;
            if (c === '\n' || c === '') {
                if (found[',']) tally[',']++;
                if (found[';']) tally[';']++;
                found[','] = found[';'] = false;
                rows++;
            }
        }
    }
    return tally[';'] > tally[','] ? ';' : ',';
}
function fromText(s,name,ext){if(ext==='json')return validate(JSON.parse(s.replace(/^\uFEFF/,'')));var sep=delimiter(s,ext);return validate({schemaVersion:1,tables:blocks(parseDelimited(s,sep),name||''),warnings:[]});}
