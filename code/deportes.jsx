    function formatoGD(n) {
        n = parseInt(n, 10);

        if (n > 0) {
            return "+" + n;
        }

        return String(n);
    }

    function construirFilaNormalizada(pos, full, shortName, pj, g, e, p, gf, gc, gd, pts) {
        return {
            posicion: parseInt(pos, 10),
            equipoOriginal: normalizarEspacios(full),
            equipoCorto: normalizarEspacios(shortName),
            pj: parseInt(pj, 10),
            g: parseInt(g, 10),
            e: parseInt(e, 10),
            p: parseInt(p, 10),
            gf: parseInt(gf, 10),
            gc: parseInt(gc, 10),
            gd: parseInt(gd, 10),
            puntos: parseInt(pts, 10)
        };
    }
