let nombre = document.getElementById("nombre");
let profesion = document.getElementById("profesion");
let foto = document.getElementById("foto");

let nombrePerfil = document.getElementById("nombrePerfil");
let profesionPerfil = document.getElementById("profesionPerfil");
let imagen = document.getElementById("imagen");

nombre.addEventListener("input", function() {

    nombrePerfil.innerHTML = nombre.value;

});

profesion.addEventListener("input", function() {

    profesionPerfil.innerHTML = profesion.value;

});

foto.addEventListener("input", function() {

    imagen.src = foto.value;

});