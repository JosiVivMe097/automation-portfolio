/* Extractos format interpreter. ES3-compatible: shared by Illustrator ExtendScript and CEP UI. */
var ExtractosFormat = (function () {
    var MAX_INPUT = 100000;
    var OPEN = '[[B]]';
    var CLOSE = '[[/B]]';
    var PT = /\[\[PT=([^\]]+)\]\]/gi;

    function fail(message) { return { ok: false, error: message }; }

    // Only double-bracket directives are candidates. Preserve surrounding text.
    function normalize(raw) {
        var token = /\[\s*\[\s*(\/\s*B|B|PT\s*=\s*(?:8(?:\.0)?|7[.,]5))\s*\]\s*\]/gi;
        var parts = [], at = 0, m, name, gap;
        function ambiguous(s) {
            return /\[\s*\[|\[\s*\/?\s*(?:B\b|PT\b)[^\[\]\r\n]*\]\s*\]/i.test(s);
        }
        while ((m = token.exec(raw)) !== null) {
            gap = raw.substring(at, m.index);
            if (ambiguous(gap) || /\[$/.test(gap) || raw.charAt(token.lastIndex) === ']')
                return fail('Marcador ambiguo. Revisa los corchetes, B y PT.');
            name = m[1].replace(/\s/g, '').toUpperCase().replace(',', '.');
            parts.push(gap);
            parts.push('[[' + name + ']]');
            at = token.lastIndex;
        }
        gap = raw.substring(at);
        if (ambiguous(gap)) return fail('Marcador inválido. Usa [[B]], [[/B]], [[PT=8]] o [[PT=7.5]].');
        parts.push(gap);
        return { ok: true, value: parts.join('') };
    }

    function parse(value, mode) {
        var raw = String(value === undefined || value === null ? '' : value);
        if (raw.length > MAX_INPUT) return fail('El extracto supera el límite de ' + MAX_INPUT + ' caracteres.');
        if (!raw.replace(/\s/g, '').length) return fail('Pega un extracto antes de continuar.');
        if (mode !== 'auto' && mode !== '8' && mode !== '7.5') {
            return fail('El tamaño solicitado no es válido.');
        }
        raw = raw.replace(/^\uFEFF/, '').replace(/\r\n|\n|\r/g, '\r');
        var normalized = normalize(raw);
        if (!normalized.ok) return normalized;
        raw = normalized.value;
        var markerCount = 0;
        var detectedPt = null;
        var m;
        PT.lastIndex = 0;
        while ((m = PT.exec(raw)) !== null) {
            markerCount++;
            if (m[1] !== '8' && m[1] !== '8.0' && m[1] !== '7.5') {
                return fail('Tamaño no admitido: [[PT=' + m[1] + ']]. Solo 8 o 7.5.');
            }
            detectedPt = Number(m[1]);
        }
        if (markerCount > 1) return fail('Hay más de un marcador [[PT=...]]. Deja solo uno.');
        raw = raw.replace(PT, '');

        var result = '';
        var ranges = [];
        var start = -1;
        var pos = 0;
        var insideBold = false;
        while (pos < raw.length) {
            if (raw.substr(pos, OPEN.length) === OPEN) {
                if (insideBold) return fail('Hay un [[B]] dentro de otro. Revisa las negritas.');
                insideBold = true;
                start = result.length;
                pos += OPEN.length;
                continue;
            }
            if (raw.substr(pos, CLOSE.length) === CLOSE) {
                if (!insideBold) return fail('Encontré [[/B]] sin su marcador [[B]].');
                if (result.length > start) ranges.push({ start: start, length: result.length - start });
                insideBold = false;
                start = -1;
                pos += CLOSE.length;
                continue;
            }
            result += raw.charAt(pos);
            pos++;
        }
        if (insideBold) return fail('Falta cerrar una negrita con [[/B]].');
        if (!result.replace(/\s/g, '').length) return fail('El texto resultante está vacío.');
        // Illustrator's character indexing can differ for supplementary Unicode code points.
        // Fail closed rather than apply bold to the wrong character after emojis.
        if (/[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(result)) {
            return fail('El texto contiene caracteres fuera del plano Unicode básico (por ejemplo, emojis). Quítalos para proteger la posición de las negritas.');
        }
        var size = mode === 'auto' ? (detectedPt === null ? 8 : detectedPt) : Number(mode);
        return { ok: true, normalized: normalized.value, text: result, boldRanges: ranges, size: size,
            markerSize: detectedPt, characterCount: result.length, boldCount: ranges.length };
    }
    return { parse: parse, normalize: normalize, maxInput: MAX_INPUT };
}());
if (typeof module !== 'undefined' && module.exports) module.exports = ExtractosFormat;

