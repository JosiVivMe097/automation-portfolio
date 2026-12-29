    function parseState(raw) {
        try {
            var value = JSON.parse(raw);
            if (!value || value.ok !== true) throw new Error("invalid_state");
            if (!(value.issues instanceof Array)) throw new Error("issues_missing");
            var counts = {corrections: 0, coherence: 0, attention: 0, production: 0};
            var pending = 0;
            var seen = {};
            for (var i = 0; i < value.issues.length; i++) {
                var it = value.issues[i];
                if (!it || typeof it.issueId !== "string" || !it.issueId || seen["$" + it.issueId]) throw new Error("invalid_issue_id");
                seen["$" + it.issueId] = true;
                if (!/^(pending|applied|manual|ignored)$/.test(it.status)) throw new Error("invalid_issue_status");
                var key = it.type === "correction" || it.type === "local" ? "corrections" : it.type;
                if (!Object.prototype.hasOwnProperty.call(counts, key)) throw new Error("invalid_issue_type");
                counts[key]++;
                if (it.status === "pending") pending++;
            }
            if (value.pending !== pending) throw new Error("pending_mismatch");
            for (var name in counts) {
                if (value.stats && value.stats[name] !== counts[name]) throw new Error("counter_mismatch");
            }
            var trace = value.reviewIntegrity;
            if (trace && (trace.rejectedIssues || trace.receivedIssues !== value.issues.length ||
                trace.validatedIssues !== value.issues.length || trace.normalizedIssues !== value.issues.length ||
                trace.renderableIssues !== value.issues.length)) throw new Error("integrity_mismatch");
            return value;
        } catch (_) {
            return {ok: false, error: "No se pudo completar correctamente la revisión. Intenta nuevamente."};
        }
    }

