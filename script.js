// console.log("javascript")

const button = document.getElementById("Calc");
const input = document.getElementById("radius");
const output = document.getElementById("output");

button.addEventListener('click', function calc(){
    // console.log("Works");
    let radius = input.value;
    let circ = 2 * Math.PI * radius;
    let area = radius * radius * Math.PI
    console.log(circ.toFixed(2));


    output.innerText = `Riņka līnija ir ${circ.toFixed(2)} cm un laukums ir ${area.toFixed(2)} cm^2`

});