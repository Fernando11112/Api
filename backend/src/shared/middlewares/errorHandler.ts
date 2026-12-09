import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ message: "Ruta no encontrada" });
};

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const status = err instanceof AppError ? err.statusCode : 500;
  res.status(status).json({ message: err.message || "Error interno del servidor" });
};
