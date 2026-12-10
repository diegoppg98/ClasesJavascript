/*let edad = 6;

if (edad == 1) {
    console.log("Eres un bebe");
}
else if (edad == 2) {
    console.log("Eres un ninio");
}
else if (edad == 3) {
    console.log("Eres un adolescente");
}
else if (edad == 4) {
    console.log("Eres un joven");
}
else if (edad == 5) {
    console.log("Eres un adulto");
}
else {
    console.log("Eres un anciano");
}
*/
let edadSwitch = 6;

switch (edadSwitch) {
    case 1:
        console.log("Eres un bebe");
        break;
    case 2:
        console.log("Eres un ninio");
        break;
    case 3:
        console.log("Eres un adolescente");
        break;
    case 4:
        console.log("Eres un joven");
        break;
    case 5:
        console.log("Eres un adulto");
        break;
    default:
        console.log("Eres un anciano");
}

console.log("Fin programa");