import { Request, Response } from "express";
import { createLIS, findByNoTrans } from "../services/lisService";
import { responseSuccess, responseError } from "../utils/responseHelper";
import { AppError } from "../utils/appError";
import { logger } from "../utils/logger";

export const createLISController = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    await createLIS(data);

    return res.status(200).json(responseSuccess("Data berhasil disimpan", 200));
  } catch (error) {
    if (error instanceof AppError) {
      logger.warn("Validation Error", { message: error.message });

      return res
        .status(error.statusCode)
        .json(responseError(error.message, error.statusCode));
    }

    logger.error("System Error", {
      error: error instanceof Error ? error.message : "Unknown",
    });
    return res
      .status(500)
      .json(responseError("Terjadi kesalahan pada server", 500));
  }
};

export const getLISByNoTrans = async (req: Request, res: Response) => {
  try {
    const { no_trans } = req.params;

    logger.info("Getting LIS data by no_trans", { no_trans });

    const data = await findByNoTrans(no_trans as string);

    if (!data) {
      logger.warn("LIS data not found", { no_trans });
      return res.status(404).json(responseError("Data not found", 404));
    }

    logger.info("LIS data retrieved successfully", { no_trans });

    res.status(200).json(responseSuccess("Berhasil", 200, data));
  } catch (error) {
    logger.error("Failed to get LIS data", {
      error: error instanceof Error ? error.message : "Unknown error",
    });

    res
      .status(500)
      .json(
        responseError(
          error instanceof Error ? error.message : "Failed to get LIS data",
          500,
        ),
      );
  }
};
