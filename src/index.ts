import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import path from "path";

const env = process.env.NODE_ENV || "development";
const envPath = path.resolve(
  process.cwd(),
  env === "production" ? ".env.production" : ".env.development",
);
dotenv.config({ path: envPath });

import cors from "cors";
import compression from "compression";
import lisRoutes from "./routes/lisRoute";
import { logger } from "./utils/logger";

const app = express();

app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const apiPrefix = env === "production" ? "/api-lis/prod" : "/api-lis/dev";
app.use(`${apiPrefix}`, lisRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API LIS is running" });
});

app.use((req, res) => {
  res.status(404).json({
    response: { message: "Route not found" },
    metadata: { message: "Not Found", code: 404 },
  });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error("System Error:", err);
  res.status(500).json({
    response: { message: err.message },
    metadata: { message: "Internal Server Error", code: 500 },
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server berjalan di mode [${env.toUpperCase()}]`);
  logger.info(`Membaca file env: ${envPath}`);
  logger.info(`Base URL: http://localhost:${PORT}${apiPrefix}/lis`);
});

export default app;
