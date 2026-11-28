let rojo = document.getElementById("rojo");
let amarillo = document.getElementById("amarillo");
let verde = document.getElementById("verde");
let botonRojo = document.getElementById("botonRojo");
let botonAmarillo = document.getElementById("botonAmarillo");
let botonVerde = document.getElementById("botonVerde");
let mensaje = document.getElementById("mensaje");

botonRojo.addEventListener("click", function() {
    rojo.style.backgroundColor = "red";
    amarillo.style.backgroundColor = "#555555";
    verde.style.backgroundColor = "#555555";

    mensaje.innerHTML = "detente";

});

botonAmarillo.addEventListener("click", function() {

    rojo.style.backgroundColor = "#555555";
    amarillo.style.backgroundColor = "yellow";
    verde.style.backgroundColor = "#555555";

    mensaje.innerHTML = "precaucion";

});

botonVerde.addEventListener("click", function() {

    rojo.style.backgroundColor = "#555555";
    amarillo.style.backgroundColor = "#555555";
    verde.style.backgroundColor = "green";

    mensaje.innerHTML = "puedes seguir";

});