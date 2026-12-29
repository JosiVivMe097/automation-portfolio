(function (global) {
    "use strict";

    var state = {
        connected: false,
        connectionLabel: "Conectando",
        connectionClass: "connection connection-idle",
        medium: "ED",
        workingDate: "",
        context: null,
        editionCreated: false,
        contextRefreshing: false,
        contextStatus: "idle",
        editionStatus: "Edición sin crear",
        photosStatus: "Fotos sin crear",
        imageJobs: {hasPending: false, latestStatus: "IDLE", pending: 0, total: 0, totalRelevant: 0, current: 0},
        imageCancellation: {photosPending: 0, qfCount: 0, busy: false, busyName: "", editionTaskActive: false},
        imageCancellationInFlight: false,
        qf: {count: 0, ready: 0, pending: 0, error: 0, awaitingNextClick: false},
        qfFeedbackActive: false,
        categories: [],
        selectedDestination: "Edición",
        statusMain: "Listo",
        queue: "-",
        lastAction: "-",
        lastRawResult: "",
        operation: {operationId: "", operationType: "", status: "idle", startedAt: 0, lastHeartbeat: 0, cancelRequested: false, progressCurrent: 0, progressTotal: 0, message: ""}
    };

    var listeners = [];

    function copy(source) {
        var result = {};
        var key;

        for (key in source) {
            if (source.hasOwnProperty(key)) {
                result[key] = source[key];
            }
        }

        return result;
    }

    function notify() {
        var snapshot = copy(state);
        var index;

        for (index = 0; index < listeners.length; index += 1) {
            listeners[index](snapshot);
        }
    }

    function set(values) {
        var key;

        for (key in values) {
            if (values.hasOwnProperty(key)) {
                state[key] = values[key];
            }
        }

        notify();
    }

    function get() {
        return copy(state);
    }

    function subscribe(listener) {
        listeners.push(listener);
        listener(copy(state));
    }

    global.OasisState = {
        get: get,
        set: set,
        subscribe: subscribe
    };
}(window));

