import express from "express";
import cors from "cors";
import compression from "compression";
import helmet from "helmet";
import morgan from "morgan";
import v1Routes from "./api/v1";
import { notFound, errorHandler } from "./shared/middlewares/errorHandler";

export const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()) : true }));
app.use(compression());
app.use(helmet());
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));
app.use("/api/v1", v1Routes);
app.use(notFound);
app.use(errorHandler);
