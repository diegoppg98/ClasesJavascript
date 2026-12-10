function saludar(){
    console.log("Hola, bienvenido a la clase de JavaScript");
}

for(let i=0; i<5; i++){
    saludar();
}
 
function saludarPorNombre(nombre, edad){
    console.log("Hola " +nombre + ", tienes " + edad + " años");
}

saludarPorNombre("Alex", 18);



function calcularAreaCirculo(radio){
    let area = 3.14 * radio * radio;
    console.log("El area del circulo es: " + area);
}

calcularAreaCirculo(5);



function calcularAreaCuadrado(lado){
    let area = lado * lado;
    return area;
}

let areaCuadrado = calcularAreaCuadrado(7);
console.log("El area del cuadrado es: " + areaCuadrado);
console.log("El area del cuadrado es: " + areaCuadrado);


function numeroMayor(num1, num2){
    if(num1 > num2){
        return num1;
    }

    else{
        return num2;  
    }
}

let nMayor = numeroMayor(20, 20);
console.log("El numero mayor es: " + nMayor);


