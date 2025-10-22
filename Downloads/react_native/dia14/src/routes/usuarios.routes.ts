import { Router } from "express";
import { createUsuario, listUsuarios } from "../controllers/usuarios.controller";
import { validateBody } from "../middlewares/validate";
import { usuarioCreateSchema } from "../schemas/usuario.schema";

const router = Router();

// POST /usuarios → crear usuario nuevo
router.post("/", validateBody(usuarioCreateSchema), createUsuario);

// GET /usuarios → listar todos los usuarios
router.get("/", listUsuarios);

export default router;
