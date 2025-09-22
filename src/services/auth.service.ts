
//En el contexto de JWT (JSON Web Tokens), la constante JWT_SECRET es la clave secreta que tu servidor usa para:

// Firmar los tokens cuando un usuario inicia sesión.

// Verificar que los tokens recibidos después no fueron modificados. DEVE IR EN EL ARCHIVO .ENV
import dotenv from 'dotenv';
import { User } from '../models/user.interface'; //importamos la interfaz del usuario
import jwt from 'jsonwebtoken';
import e from 'express';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret'; //si no encuentra la variable de entorno usara 'default_secret'

export const generateToken =(user:User):string => {
    //lógica para generar el token usando JWT_SECRET
    return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
}//devolvera un string que sera jesonwebtoken