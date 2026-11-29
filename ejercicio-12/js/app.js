let numero = document.getElementById("numero");
let boton = document.getElementById("generar");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {

    let valor = Number(numero.value);

    resultado.innerHTML = "";
    if (numero.value == "") {

        resultado.innerHTML = "sscribe tu numero";

    } else {
        for (let i = 1; i <= 10; i++) {

            resultado.innerHTML += valor + " x " + i + " = " + (valor * i) + "<br>";
        }
    }

});