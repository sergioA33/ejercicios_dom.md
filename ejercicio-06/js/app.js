let peso = document.getElementById("peso");
let estatura = document.getElementById("estatura");
let boton = document.getElementById("calcular");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {

    let valorPeso = Number(peso.value);
    let valorEstatura = Number(estatura.value);

    if (peso.value == "" || estatura.value == "") {

        resultado.innerHTML = "completa los dos campos";

    } else if (valorPeso <= 0 || valorEstatura <= 0) {

        resultado.innerHTML = "ingrse valores validos ";

    } else {

        let imc = valorPeso / (valorEstatura * valorEstatura);

        resultado.innerHTML = "Tu IMC es " + imc.toFixed(2);

    }

});