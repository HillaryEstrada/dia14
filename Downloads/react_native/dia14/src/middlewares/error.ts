import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, _: Request, res: Response, __: NextFunction) {
  console.error("Error capturado:", err);
  res.status(500).json({ mensaje: "Error inesperado en el servidor" });
}
