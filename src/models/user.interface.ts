export interface User {
    id: number;
    email: string;
    password: string;
}//estructura del usuario
//aqui se define la estructura del usuario que va a tener la base de datos
//y que va a usar typescript para validar los datos que se envian y reciben
//en las rutas de la API
//si no fuera obligatorio se pone el signo de interrogacion ? despues del nombre del campo
//ejemplo: id?: number;  esto indica que el campo id es opcional
//pero en este caso todos los campos son obligatorios