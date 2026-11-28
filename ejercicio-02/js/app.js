let contador = 0;

let numero = document.getElementById("contador");
let sumar = document.getElementById("sumar");
let reiniciar = document.getElementById("reiniciar");
sumar.addEventListener("click", function() {

    contador = contador + 1;
    numero.innerHTML = contador;

    if (contador == 10) {
        numero.style.color = "green";
    }

});

reiniciar.addEventListener("click", function() {
    contador = 0;
    numero.innerHTML = contador;
    numero.style.color = "black";

});