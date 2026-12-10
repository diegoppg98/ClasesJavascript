let numero = prompt("Ingresa un numero"); 
let suma=0;

while(numero>=0){
    suma = Number(numero) + suma;
    numero = prompt("Ingresa un numero");
}

console.log("La suma es: " + suma);

//Ejercicio 2
//Multiplicar todos los numeros ingresados menores que 30
//hasta que el usuario introduzca el numero 0