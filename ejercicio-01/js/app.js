let nombre = document.getElementById("nombre");
let boton = document.getElementById("boton");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {

    if (nombre.value == "") {
        resultado.textContent = "escribe tu nombre antes";
    } else {
        resultado.textContent = "¡hola, " + nombre.value + "! bienvenid@.";
    }

});