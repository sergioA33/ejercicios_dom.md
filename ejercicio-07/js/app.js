let contrasena = document.getElementById("contrasena");
let resultado = document.getElementById("resultado");

contrasena.addEventListener("input", function() {

    let cantidad = contrasena.value.length;

    if (cantidad < 6) {

        resultado.innerHTML = "contraseña muy corta";
        resultado.style.color = "red";

    } else if (cantidad <= 9) {

        resultado.innerHTML = "contraseña bien";
        resultado.style.color = "orange";

    } else {

        resultado.innerHTML = "contraseña fuerte";
        resultado.style.color = "green";

    }

});