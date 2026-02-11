import sumar from "./sumador.js";
import multiplicar from "./multiplicador.js";

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const resultado = document.querySelector("#resultado-div");

const sumarBtn = document.querySelector("#sumar-button");
const multiplicarBtn = document.querySelector("#multiplicar-button");

console.log("presenter.js cargado");

sumarBtn.addEventListener("click", () => {
  const a = Number(first.value);
  const b = Number(second.value);

  resultado.innerHTML = "<p>" + sumar(a, b) + "</p>";
});

multiplicarBtn.addEventListener("click", () => {
  const a = Number(second.value);
  const b = Number(first.value);

  resultado.innerHTML = "<p>" + multiplicar(a, b) + "</p>";
});
