import express from "express";
import cors from "cors";
import usuariosRouter from "./routes/usuarios.routes";
import tareasRouter from "./routes/tareas.routes";
import { errorHandler } from "./middlewares/error";

const app = express();
app.use(cors());
app.use(express.json());
app.use(errorHandler);

// Ruta principal
app.get("/", (req, res) => {
  res.send("Bienvenido a la API REST del Día 13 — Usuarios y Tareas");
});

// Endpoints
app.use("/usuarios", usuariosRouter);
app.use("/tareas", tareasRouter); // nueva ruta para tareas

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
