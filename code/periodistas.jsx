    function jvPeriodistasAsignar() {
        if(app.documents.length===0){ alert("No hay ningún documento abierto."); return; }
        var doc=app.activeDocument;
        if(!doc.saved){ alert("Primero guarda el documento."); return; }
        var medio=jvPeriodistasDetectarMedioDocumento(doc);
        if(!medio){ alert("No pude determinar si este documento pertenece a ED, CN o LM.\r\rGuárdalo dentro de la estructura de la edición antes de asignar."); return; }
        var sel=jvPeriodistasSeleccionValida();
        var modo="TODOS", usarSel=false;
        if(sel.length){
            usarSel=confirm("Hay " + sel.length + " elemento(s) seleccionado(s).\r\r¿Asignar solo lo seleccionado?\r\rAceptar = solo selección\rCancelar = todo el documento");
            if(usarSel) modo="SELECCION";
        }
        var nombre=prompt("Nombre de la asignación",obtenerNombreSinExtension(doc.name));
        if(nombre===null) return; nombre=limpiarNombreArchivo(nombre);
        if(!nombre){alert("El nombre de la asignación no puede estar vacío.");return;}
        var r=procesarDocumento(doc,medio,modo,usarSel?sel:null,nombre);
        if(r.estado==="OK") alert("Asignación lista.\r\r"+nombre+"\rContenidos exportados: "+r.exportados+(r.mensaje&&r.mensaje!=="correcto"?"\r\r"+r.mensaje:""));
        else if(r.estado!=="CANCELAR_TODO") alert("No se pudo completar la asignación.\r\r"+r.mensaje);
    }
