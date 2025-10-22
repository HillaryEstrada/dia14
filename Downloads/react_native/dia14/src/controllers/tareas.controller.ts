import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { z } from "zod";

// Definimos un esquema de validación con Zod
const tareaSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().optional(),
  usuarioId: z.number().int().positive("El ID de usuario debe ser positivo"),
  completada: z.boolean().optional(),
});

// Crear una nueva tarea
export const crearTarea = async (req: Request, res: Response) => {
  try {
    const { titulo, descripcion, usuarioId } = req.body;
    // Validación básica
    if (!titulo || !usuarioId)
      return res.status(400).json({ error: "Título y usuarioId son requeridos" });

    const nueva = await prisma.tarea.create({
      data: { titulo, descripcion, usuarioId },
    });

    res.json(nueva);
  } catch (err) {
    res.status(500).json({ error: "Error al crear tarea", detalles: err });
  }
};

// Obtener todas las tareas
export const listarTareas = async (req: Request, res: Response) => {
  try {
    const tareas = await prisma.tarea.findMany({
      include: { usuario: true }, // trae el usuario asociado
    });
    res.json(tareas);
  } catch {
    res.status(500).json({ error: "Error al listar tareas" });
  }
};

// Actualizar tarea por ID
export const actualizarTarea = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, completada } = req.body;

    const tarea = await prisma.tarea.update({
      where: { id: Number(id) },
      data: { titulo, descripcion, completada },
    });

    res.json(tarea);
  } catch {
    res.status(500).json({ error: "Error al actualizar tarea" });
  }
};

// Eliminar tarea
export const eliminarTarea = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.tarea.delete({ where: { id: Number(id) } });
    res.json({ mensaje: "Tarea eliminada" });
  } catch {
    res.status(500).json({ error: "Error al eliminar tarea" });
  }
};
