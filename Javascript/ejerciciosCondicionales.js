
let rol = "usuario"; // "usuario", "moderador", "admin"
let estaAutenticado = true;
let esPropietario = false;
let tienePermisoEspecial = false;
let recursoPrivado = true;

Reglas:

//Si no está autenticado → acceso denegado.
//El propietario puede acceder siempre.
//Un admin puede acceder a cualquier recurso.
//Un moderador puede acceder a recursos privados si tiene permiso especial.
//Un usuario normal solo puede acceder a recursos que no sean privados.
//Si el rol no existe → "Rol no válido".


if(rol === "usuario" || rol === "moderador" || rol === "admin"){
    if(estaAutenticado){
        if(esPropietario || rol === "admin"){
            console.log("Acceso permitido");
        }
        else if(rol === "moderador" && tienePermisoEspecial){
            console.log("Acceso permitido");
        }
        else if(rol === "usuario" && !recursoPrivado){
            console.log("Acceso permitido");
        }
        else{
            console.log("Acceso denegado");
        }
    }      
    else{
        console.log("Acceso denegado");
    }
}
else{
    console.log("Rol no válido");
}