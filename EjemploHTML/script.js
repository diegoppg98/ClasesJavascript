
function agregarAnimal(){
    //Recuperar el valor introducido por el usuario
    let animal = document.getElementById("entradaAnimal").value;

    //Creamos un elemento del listado (li)
    let nuevoAnimal = document.createElement("li");

    //Le damos al li un contenido (un texto)
    nuevoAnimal.innerText = animal;

    //Recuperamos la lista del HTML
    let lista = document.getElementById("listaAnimales");

    //Añadimos elemento a la lista
    lista.appendChild(nuevoAnimal);
}

function eliminarAnimal(){
    //Recuperamos la lista del HTML
    let lista = document.getElementById("listaAnimales");

    //Eliminar el ultimo elemento de la lista
    lista.removeChild(lista.lastChild);
}