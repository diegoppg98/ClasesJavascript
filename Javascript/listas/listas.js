//Crear lista
let listaComida = ["Hamburguesa", "Pizza", "Patatas"];

//Acceder a un elemento
console.log("Primer elemento: " + listaComida[0]);

//Modificar un valor
listaComida[1] = "Ensalada";

//Añadir elemento al final
listaComida.push("Pasta");
listaComida.push("Pollo");


//Añadir elemento al principio
listaComida.unshift("Arroz");


//Eliminar ultimo elmento
listaComida.pop();

//Eliminar primer elemento
listaComida.shift();

//Eliminar elemento en posicion especifica
listaComida.splice(2, 1);

//Añadir elemento en posicion especifica
listaComida.splice(1, 0, "Kebab", "Nuggets");

//Longitud de la lista
console.log("Longitud de la lista: " + listaComida.length);

//Recorrer lista
for(let posicion=0; posicion < listaComida.length; posicion++){
    console.log(listaComida[posicion]);
}

//Ordenar lista
listaComida.sort();

//for of: sirve para recorrer listas
for(comida of listaComida){
    console.log(comida);
}

//for in: sirve para recorrer posiciones 
for(posicion in listaComida){
    console.log(posicion);
    console.log(listaComida[posicion]);
}

const coches = ["Audi", "Mercedes", "BMW"];

const peliculas = [100]; // Array con un solo elemento

const peliculas2 = new Array(100); // Array vacío con longitud 100



//Ejercicios