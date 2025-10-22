// Importamos Zod para validar los datos del usuario
import { z } from "zod";

// Definimos el esquema de creación
export const usuarioCreateSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  correo: z.string().email("Correo inválido"),
  activo: z.boolean().optional(),
});

// Creamos un esquema parcial para actualizaciones
export const usuarioUpdateSchema = usuarioCreateSchema.partial();
