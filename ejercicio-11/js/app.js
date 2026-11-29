let formulario = document.getElementById("formulario");

let nombre = document.getElementById("nombre");
let correo = document.getElementById("correo");
let edad = document.getElementById("edad");

let errorNombre = document.getElementById("errorNombre");
let errorCorreo = document.getElementById("errorCorreo");
let errorEdad = document.getElementById("errorEdad");

let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    errorNombre.innerHTML = "";
    errorCorreo.innerHTML = "";
    errorEdad.innerHTML = "";
    resultado.innerHTML = "";

    let valido = true;

    if (nombre.value == "") {
        errorNombre.innerHTML = "escribe tu nombre";
        valido = false;
    }

    if (correo.value == "") {
        errorCorreo.innerHTML = "escribe tu correo";
        valido = false;
    } else if (!correo.value.includes("@")) {
        errorCorreo.innerHTML = "el correo tiene que tener  @";
        valido = false;
    }

    if (edad.value == "") {
        errorEdad.innerHTML = "escribe tu edad";
        valido = false;
    } else if (Number(edad.value) < 18) {
        errorEdad.innerHTML = "tiene que tener 18 años o mas";
        valido = false;
    }

    if (valido == true) {
        resultado.style.color = "green";
        resultado.innerHTML = "registro completado correctamente";
    }

});