import { error } from "console";
import express, { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'
import { createUser, deleteUser, getAllUsers, getUSerById, updateUser } from "../controllers/usersController";


const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

// Midleware de JWT para ver si estmos autenticados
const autenticateToken=(req: Request, res: Response, next: NextFunction)=>{
    const authHeader = req.headers['authorization'];//busacamos el header de autorizacion
    const token = authHeader && authHeader.split(' ')[1]; //buscamos el token en el header de autorizacion, que esta en el segundo elemento
    if(!token){ //si no hay token error 401
        return res.status(401).json({error:'No autorizado'});
    }
    //si hay token, verificamos si es valido
    jwt.verify(token, JWT_SECRET, (err,decoded)=>{
        if (err) {
            console.log('error en la autenticacion', err);
            return res.status(401).json({error:'Acceso denegado'});
        }
        next();
    })
}; //con esto verificamos si estamos logueados o no

router.post("/", autenticateToken ,createUser);
router.get("/", autenticateToken ,getAllUsers);
router.get("/:id", autenticateToken ,getUSerById);
router.put("/:id", autenticateToken ,updateUser);
router.delete("/:id", autenticateToken ,deleteUser);


export default router;