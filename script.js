const formulario = document.getElementById("formulario");
const inputA = document.getElementById("valorA");
const inputB = document.getElementById("valorB");
const inputC = document.getElementById("valorC");
const mensajeError = document.getElementById("mensajeError");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  mensajeError.textContent = "";
  resultado.textContent = "";

  let textoA = inputA.value.trim();
  let textoB = inputB.value.trim();
  let textoC = inputC.value.trim();

  if (textoA === "" || textoB === "" || textoC === "") {
    mensajeError.textContent = "Debe completar todos los campos.";
    return;
  }

  let a = Number(textoA);
  let b = Number(textoB);
  let c = Number(textoC);

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    mensajeError.textContent = "Solo se permiten números.";
    return;
  }

  if (a === 0) {
    mensajeError.textContent = "El coeficiente A no puede ser cero.";
    return;
  }

  calcularDiscriminante(a, b, c);
});

function calcularDiscriminante(a, b, c) {
  let discriminante = b * b - 4 * a * c;
  resolverEcuacion(a, b, discriminante);
}

function resolverEcuacion(a, b, discriminante) {
  if (discriminante > 0) {
    let x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
    let x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
    mostrarResultado("Dos soluciones reales diferentes: x1 = " + x1.toFixed(2) + ", x2 = " + x2.toFixed(2));

  } else if (discriminante === 0) {
    let x = -b / (2 * a);
    mostrarResultado("Una sola solución real: x = " + x.toFixed(2));

  } else {
    let parteReal = (-b / (2 * a)).toFixed(2);
    let parteImaginaria = (Math.sqrt(Math.abs(discriminante)) / (2 * a)).toFixed(2);
    mostrarResultado(
      "La ecuación posee dos soluciones complejas: x1 = " + parteReal + " + " + parteImaginaria +
      "i, x2 = " + parteReal + " - " + parteImaginaria + "i"
    );
  }
}

function mostrarResultado(texto) {
  resultado.textContent = texto;
}