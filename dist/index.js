"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const env = process.env.NODE_ENV || "development";
const envPath = path_1.default.resolve(process.cwd(), env === "production" ? ".env.production" : ".env.development");
dotenv_1.default.config({ path: envPath });
const cors_1 = __importDefault(require("cors"));
const compression_1 = __importDefault(require("compression"));
const lisRoute_1 = __importDefault(require("./routes/lisRoute"));
const logger_1 = require("./utils/logger");
const app = (0, express_1.default)();
app.use((0, compression_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
const apiPrefix = env === "production" ? "/prod" : "/dev";
app.use(`${apiPrefix}`, lisRoute_1.default);
app.get("/", (req, res) => {
    res.json({ message: "API LIS is running" });
});
app.use((req, res) => {
    res.status(404).json({
        response: { message: "Route not found" },
        metadata: { message: "Not Found", code: 404 },
    });
});
app.use((err, req, res, next) => {
    logger_1.logger.error("System Error:", err);
    res.status(500).json({
        response: { message: err.message },
        metadata: { message: "Internal Server Error", code: 500 },
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    logger_1.logger.info(`Server berjalan di mode [${env.toUpperCase()}]`);
    logger_1.logger.info(`Membaca file env: ${envPath}`);
    logger_1.logger.info(`Base URL: http://localhost:${PORT}${apiPrefix}/lis`);
});
exports.default = app;
