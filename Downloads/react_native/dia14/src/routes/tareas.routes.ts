import { Router } from "express";
import {
  crearTarea,
  listarTareas,
  actualizarTarea,
  eliminarTarea,
} from "../controllers/tareas.controller";

const router = Router();

router.post("/", crearTarea); // Crear nueva tarea
router.get("/", listarTareas); // Listar todas
router.put("/:id", actualizarTarea); // Actualizar por ID
router.delete("/:id", eliminarTarea); // Eliminar por ID

export default router;
