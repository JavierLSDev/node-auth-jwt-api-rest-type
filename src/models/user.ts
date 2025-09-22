//modelo del usuario
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma.user; //este user deberia venir de schema.prisma



/*
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma.user;

este es el modelo de prisma de usuario
aqui se define la estructura de la tabla user en la base de datos
*/