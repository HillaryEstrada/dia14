// Importa PrismaClient desde el paquete generado por Prisma
import { PrismaClient } from "@prisma/client";

// Crea una instancia única del cliente para interactuar con PostgreSQL
export const prisma = new PrismaClient();
