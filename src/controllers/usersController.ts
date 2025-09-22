import { Request, Response } from "express";
import { hashPassword } from "../services/password.service";
import prisma from '../models/user'


export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        if (!email) {
            res.status(400).json({ message: 'Email is required' });
            return
        };
        if (!password) {
            res.status(400).json({ message: 'Password is required' });
            return
        };
        const hashedPassword = await hashPassword(password); //aqui iria la logica para hashear la contraseña
        const user = await prisma.create({
            data: {
                email,
                password: hashedPassword,
            },
        });
        res.status(201).json({ user }); //devolvemos un json con el usuario

    } catch (error: any) {
        if (error?.code === 'P2002' && error?.meta?.target?.includes('email')) {
            res.status(400).json({ message: 'Email already exists' });
        }
        console.error(error);
        res.status(500).json({ error: 'Error registering user' });
    }
}

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await prisma.findMany({}); // si no hay condicion me dice que traiga todos los usuarios
        res.status(200).json({ users }); //devolvemos un json con los usuarios
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Error getting users' });
    }
}
export const getUSerById = async (req: Request, res: Response): Promise<void> => {
    const userId=parseInt(req.params.id ?? '');
    try {
        const user=await prisma.findUnique({
            where:{
                id:userId
            }
        }); // se guarda en la variable user el usuario que se encuentra en la base de datos con el id que viene en la url
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return 
        }

        res.status(200).json({ user }); //si lo encontro devolvemos el user}
        
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Error getting users' });
    }
}

export const updateUser = async (req: Request, res: Response): Promise<void> => { //basicamente es hacer un put 
    const userId=parseInt(req.params.id ?? '');
    const {email, password } = req.body;
    try {
        let dataToUpdate: any = {...req.body}; //...req.body copia todas las propiedades del body
        if (password) { //si hay un passwor en el body entonces
            const hashedPassword = await hashPassword(password); //lo encripta y reemplaza en el objeto que se usará para actualizar.
            dataToUpdate.password = hashedPassword;// reemplazas el valor en dataToUpdate.password con el nuevo valor que se encripta.
        }
        if (email){
            dataToUpdate.email=email
        }
        const user = await prisma.update({
            where: {
                id: userId
            },
            data: dataToUpdate
        });
        res.status(200).json({ user }); //devolvemos un json con el usuario actualizado
    } catch (error: any) {
        if (error?.code === 'P2002' && error?.meta?.target?.includes('email')) {
            res.status(400).json({ error: 'Email already exists' }); //el email ya existe
        }else if (error?.code === 'P2025') {
            res.status(400).json({ error: 'User not found' }); //usuario no encontrado
            
        }else{
            console.error(error);
            res.status(500).json({ error: 'Error updating user' });
        }
    }
}

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    const userId=parseInt(req.params.id ?? '');
    try {
        await prisma.delete({
            where: {
                id: userId
            }
        });
        res.status(200).json({
            message:`User ${userId} deleted successfully`
         }).end();
    } catch (error: any) {
        if (error?.code === 'P2025') {
            res.status(400).json({ error: 'User not found' }); //usuario no encontrado
        }else{
            console.error(error);
            res.status(500).json({ error: 'Error deleting user' });
        }
    }
}