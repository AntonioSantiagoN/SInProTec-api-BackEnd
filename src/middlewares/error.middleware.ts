import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import { logger } from "../config/logger";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    logger.warn(`[${req.method} ${req.path}] ${err.message}`, {
      statusCode: err.statusCode,
    });
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  logger.error(`[${req.method} ${req.path}] Erro inesperado`, {
    error: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
  });
  res.status(500).json({ message: "Erro interno do servidor." });
}
