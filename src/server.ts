//Es el achivo mas importante, ya que es el que se encarga de levantar el servidor
//este es el vendadero punto de entrada de la aplicacion (entry point)
import app from "./app";

const PORT = process.env.PORT || 3000; //puerto donde se va a levantar el servidor

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING ON PORT: ${PORT}`); //EN CASTELLANO: EL SERVIDOR SE ESTÁ EJECUTANDO EN EL PUERTO:
});
