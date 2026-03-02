"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLISByNoTrans = exports.createLISController = void 0;
const lisService_1 = require("../services/lisService");
const responseHelper_1 = require("../utils/responseHelper");
const appError_1 = require("../utils/appError");
const logger_1 = require("../utils/logger");
const createLISController = async (req, res) => {
    try {
        const data = req.body;
        await (0, lisService_1.createLIS)(data);
        return res.status(200).json((0, responseHelper_1.responseSuccess)("Data berhasil disimpan", 200));
    }
    catch (error) {
        if (error instanceof appError_1.AppError) {
            logger_1.logger.warn("Validation Error", { message: error.message });
            return res
                .status(error.statusCode)
                .json((0, responseHelper_1.responseError)(error.message, error.statusCode));
        }
        logger_1.logger.error("System Error", {
            error: error instanceof Error ? error.message : "Unknown",
        });
        return res
            .status(500)
            .json((0, responseHelper_1.responseError)("Terjadi kesalahan pada server", 500));
    }
};
exports.createLISController = createLISController;
const getLISByNoTrans = async (req, res) => {
    try {
        const { no_trans } = req.params;
        logger_1.logger.info("Getting LIS data by no_trans", { no_trans });
        const data = await (0, lisService_1.findByNoTrans)(no_trans);
        if (!data) {
            logger_1.logger.warn("LIS data not found", { no_trans });
            return res.status(404).json((0, responseHelper_1.responseError)("Data not found", 404));
        }
        logger_1.logger.info("LIS data retrieved successfully", { no_trans });
        res.status(200).json((0, responseHelper_1.responseSuccess)("Berhasil", 200, data));
    }
    catch (error) {
        logger_1.logger.error("Failed to get LIS data", {
            error: error instanceof Error ? error.message : "Unknown error",
        });
        res
            .status(500)
            .json((0, responseHelper_1.responseError)(error instanceof Error ? error.message : "Failed to get LIS data", 500));
    }
};
exports.getLISByNoTrans = getLISByNoTrans;
