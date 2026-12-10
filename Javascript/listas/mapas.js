//Crear HashMap
let mapa = new Map();

let estudiantes = new Map([
    ["71493758B", 5],
    ["71493759C", 8],
    ["71596759N", 8],
    ["71493760D", 7]
]);

//Añadir (o modificar) un nuevo elemento
estudiantes.set("71493761E", 9);

//Acceder a un elemento
console.log(estudiantes.get("71493758B"));

//Eliminar un elemento
estudiantes.delete("71493760D");

//Recorrer los elementos por clave
for(let clave of estudiantes.keys()){
    console.log("Clave: " + clave);
    console.log("Valor: " + estudiantes.get(clave));
}

//Recorrer los elementos por valor
/*for(let clave of estudiantes.values()){
    console.log("Valor: " + clave);
}*/
