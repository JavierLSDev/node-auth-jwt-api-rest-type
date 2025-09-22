import { Request, Response } from "express";
import { comparePasswords, hashPassword } from "../services/password.service";
import prisma from '../models/user'
import { generateToken } from "../services/auth.service";
import { compare } from "bcrypt";

//Controlador para registrar un nuevo usuario
export const register = async (req:Request, res:Response):Promise<void> => {
  const { email, password } = req.body;

  try {
    if(!email) {
      res.status(400).json({ message: 'Email is required' });
      return
    };
    if(!password) {
      res.status(400).json({ message: 'Password is required' });
      return
    };
    const hashedPassword = await hashPassword(password); //aqui iria la logica para hashear la contraseña
    console.log(hashedPassword)

    const user = await prisma.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    //apenas se registre generaremos un token, para eso debeemos crear un archivo con el servicio en este caso auth.service.ts
    const token = generateToken(user);
    res.status(201).json({ token }); //devolvemos el token al usuario al registrarse sera valido durante una hora, pasado ese tiempo debera iniciar sesion de nuevo
  } catch (error:any) {
    if (error?.code === 'P2002' && error?.meta?.target?.includes('email')) {
      res.status(400).json({ message: 'Email already exists' });
    }
    console.error(error);
    res.status(500).json({ error: 'Error registering user' });
  }
};
//:Promise<void> indica que la funcion devuelve un void(vacio) de manera asincrona

//Hashear una contraseña significa convertirla en una cadena de texto irreconocible usando una función hash criptográfica.


//Controlador para LOGIN USER

export const login=async (req:Request, res:Response):Promise<void> => {

  const { email, password } = req.body;

  try {

    if(!email) {
      res.status(400).json({ message: 'Email is required' });
      return
    };
    if(!password) {
      res.status(400).json({ message: 'Password is required' });
      return
    };
    const user = await prisma.findUnique({  where: {email}}) //buscamos al usuario en la base de datos por email email=email => email
    if (!user){
      res.status(404).json({ error: 'User not found' });
      return
    }
    const passwordMatch = await comparePasswords(password, user.password); //comparador de contraseñas

    if (!passwordMatch) {
      res.status(401).json({ error: 'Invalid credentials' });
    } 
    const token = generateToken(user);
    res.status(200).json({ token });
  } catch (error:any) {
    console.log('error', error);
  }

}