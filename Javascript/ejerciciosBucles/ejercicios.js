//Calcular factorial de un numero
//El factorial de 5=5*4*3*2*1=120
/*
let sumaFactorial = 1;

for(let factorial = 5; factorial>=1;factorial--){
    sumaFactorial = factorial * sumaFactorial;
}

console.log("El factorial de 5 es: " + sumaFactorial);
*/

//Piramide
let nPiramide = 10;
let fila = "";

//Recorre las filas
for(let i=1; i<=nPiramide; i++){
    //Recorrer columnas
    for(let j=1; j<=i; j++){
        fila = fila + "* ";
    } 
    console.log(fila);
    fila = "";
}

// * 
// * * 
// * * * 
// * * * * 
// * * * * * 


