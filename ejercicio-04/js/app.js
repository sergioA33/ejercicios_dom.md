let color = document.getElementById("color");
let tarjeta = document.getElementById("tarjeta");

color.addEventListener("change", function() {

    tarjeta.style.backgroundColor = color.value;

});