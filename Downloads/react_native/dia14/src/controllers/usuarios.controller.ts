import { Request, Response } from "express";
import { prisma } from "../db/prisma";

// Crear usuario
export async function createUsuario(req: Request, res: Response) {
  const nuevo = await prisma.usuario.create({ data: req.body });
  res.json(nuevo);
}

// Listar usuarios
export async function listUsuarios(req: Request, res: Response) {
  const usuarios = await prisma.usuario.findMany({ include: { tareas: true } });
  res.json(usuarios);
}
