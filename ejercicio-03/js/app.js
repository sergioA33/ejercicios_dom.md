let texto = document.getElementById("texto");
let resultado = document.getElementById("resultado");

texto.addEventListener("input", function() {

    resultado.innerHTML = texto.value;

});