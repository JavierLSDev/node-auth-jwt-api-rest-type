// RUTAS DE AUTENTICACION, para poder hacer las rutas necesitamos hacer los controllers
//que es donde va la logica de las rutas, y los middlewares que es donde van las validaciones
//de las rutas

//y para hacer un controller necesitamos un modelo, que es donde va la estructura de la base de datos
//tanto typescript como prismas necesitan de un modelo 

import express from "express";
import { register,login } from "../controllers/authController";

const router = express.Router();

router.post("/register",register); //register viene del controlador authController
router.post("/login",login);

export default router;