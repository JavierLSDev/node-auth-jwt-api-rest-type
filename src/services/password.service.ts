import bcrypt from 'bcrypt';

//En bcrypt, la constante SALT_ROUNDS (también llamada cost factor) indica cuántas veces se aplica el algoritmo internamente para generar el hash.
const SALT_ROUNDS:number = 10;

//Función para hashear la contraseña, resibimos la contraseña como string y devolvemos una promesa que resuelve en un string(hasheada)
export const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, SALT_ROUNDS);
};
//comparador de constrasenas
export const comparePasswords = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};  



/*
bcrypt.hash() toma dos parámetros:

password: la contraseña original.

SALT_ROUNDS: el número de rondas de "salteado" (complejidad del hash).
*/