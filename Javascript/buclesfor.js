/*
for(let numero=1; numero<=10; numero=numero+1){
    console.log("Hola: " + numero);
}

for(let i=0; i<1000; i++){
  console.log(i);
}

//Numeros pares
for(let i=0; i<100; i=i+2){
  console.log(i);
}

for(let i=0; i<100; i=i++){
  if(i%2==0){
    console.log(i);
  }
}
*/
 
//Numeros divisibles entre 2 y entre 5
for(let i=0; i<100000; i++){
  if(i%2==0 && i%5==0){
    console.log(i);
  }
}

for(let i=0; i<100000; i=i+10){
    console.log(i);
}

console.log("Adios");