let imagenPrincipal = document.getElementById("imagenPrincipal");
let titulo = document.getElementById("titulo");
let miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(function(imagen) {

    imagen.addEventListener("click", function() {
        imagenPrincipal.src = imagen.dataset.imagen;
        titulo.innerHTML = imagen.dataset.titulo;
    });

});