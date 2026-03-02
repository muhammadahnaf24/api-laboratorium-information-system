"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseError = exports.responseSuccess = void 0;
const responseSuccess = (message, code = 200, data, pagination) => {
    return {
        metadata: {
            code: code,
            message,
        },
        response: {
            tanggal: new Date().toLocaleString(),
            ...(data !== undefined && { data }),
        },
        ...(pagination && { pagination }),
    };
};
exports.responseSuccess = responseSuccess;
const responseError = (message, code = 400, errors) => {
    return {
        ...(errors && { errors: Array.isArray(errors) ? errors : [errors] }),
        metadata: {
            code: code,
            message: message,
        },
        response: {
            tanggal: new Date().toLocaleString(),
        },
    };
};
exports.responseError = responseError;
