let producto = document.getElementById("producto");
let boton = document.getElementById("agregar");
let lista = document.getElementById("lista");
let mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {

    if (producto.value == "") {
        mensaje.innerHTML = "Escribe un producto";

    } else {
        let nuevoProducto = document.createElement("li");
        nuevoProducto.innerHTML = producto.value;

        lista.appendChild(nuevoProducto);
        producto.value = "";
        mensaje.innerHTML = "";

    }
});