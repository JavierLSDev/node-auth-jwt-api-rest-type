import dotenv from 'dotenv';     
// Importa la librería dotenv, que sirve para cargar variables de entorno 
// desde un archivo .env a process.env (ej: claves, URLs, configuraciones).

dotenv.config();                 
// Ejecuta la función config() de dotenv, lo que hace que todas las 
// variables definidas en el archivo .env estén disponibles en process.env.

import express from 'express';   
// Importa la librería Express, que es un framework de Node.js 
// para crear aplicaciones web y APIs de manera más sencilla.
import authRoutes from './routes/authRouters'
import userRoutes from './routes/userRoutes'

const app = express();           
// Crea una instancia de la aplicación Express. 
// 'app' será el servidor sobre el que definirás middlewares y rutas.

app.use(express.json());         
// Middleware integrado de Express. Le dice a la app que 
// debe interpretar automáticamente el cuerpo (body) de las solicitudes 
// con formato JSON, transformándolas en objetos JavaScript accesibles en req.body.

// ROUTES
// Aquí es donde se van a definir las rutas de tu API 
// (ej: app.get('/users', ...), app.post('/login', ...)).

app.use('/auth',authRoutes)
app.use('/users',userRoutes)

// AUTENTICACION
// Aquí puedes agrupar las rutas relacionadas con login, registro, etc.

// USER
// Aquí puedes agrupar las rutas relacionadas con los usuarios 
// (ej: crear, actualizar, listar usuarios).

export default app;              
// Exporta la instancia de la aplicación Express. 
// Esto permite importarla en otros archivos, por ejemplo en un 'server.ts' 
// donde realmente haces app.listen(3000).
