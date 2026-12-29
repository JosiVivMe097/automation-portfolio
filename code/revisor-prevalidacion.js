    function prevalidateAndReview(action) {
        if (apiBusy || operationPending) return;
        operationPending = true;
        var operationEpoch = ++screenEpoch;
        invalidatePageState();
        var analysisId = "analysis-" + operationEpoch + "-" + new Date().getTime();
        showLoading("Leyendo página…", "Comprobando contenido antes de enviarlo");
        window.setTimeout(function () {
            if (operationEpoch !== screenEpoch) return;
            apiCall(action.prevalidateMethod, [analysisId], function (error, raw) {
                if (error) {
                    setScreen("screenHome");
                    toast(error);
                    return;
                }

                var result = parseHostJSON(raw);
                if (!result || result.ok !== true) {
                    setScreen("screenHome");
                    toast(result && result.error ? result.error : "No se pudo prevalidar la nota.");
                    return;
                }

                if (!result.state || result.state.analysisValid !== true || result.state.analysisOperationId !== analysisId) {
                    invalidatePageState(); setScreen("screenHome");
                    toast("No hay contenido analizado en la página actual. Analiza la página antes de revisar.");
                    return;
                }
                state = result.state;
                preparedAnalysisId = analysisId;
                if (result.warnings && result.warnings.length) {
                    showPrevalidation(result.warnings, action);
                    return;
                }

                pendingAIReview = action;
                continuePreparedAIReview();
            });
        }, 40);
    }
