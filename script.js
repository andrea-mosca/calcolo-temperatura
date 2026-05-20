//scelta variabili elementi html
const input = document.getElementById("temperatura");
const btnC = document.getElementById("btn-c");
const btnF = document.getElementById("btn-f");
const converti = document.getElementById("btn-converti");
const reset = document.getElementById("btn-reset");
const risultato = document.getElementById("risultato");

//°C = (°F − 32) × 5/9
//°F = (°C × 9/5) + 32

var conversioneFahrenheit = function (celsius) {
  var fahrenheit = (celsius * 9) / 5 + 32;
  return fahrenheit;
};
var conversioneCelsius = function (fahrenheit) {
  var celsius = ((fahrenheit - 32) * 5) / 9;
  return celsius;
};

// scelta conversione
let modalitaScelta = null;

btnC.addEventListener("click", function () {
  modalitaScelta = "c";
  btnC.style.backgroundColor = "blue";
  btnF.style.backgroundColor = "lightgray";
});
btnF.addEventListener("click", function () {
  modalitaScelta = "f";
  btnF.style.backgroundColor = "blue";
  btnC.style.backgroundColor = "lightgray";
});

// logica conversione
converti.addEventListener("click", function () {
  let valoreCalcolato;
  var valore = parseFloat(input.value);
  converti.style.backgroundColor = "green";

  if (isNaN(valore)) {
    risultato.textContent = "Errore: inserisci un numero valido!";
    risultato.style.color = "red";
    return;
  }

  if (modalitaScelta === null) {
    risultato.textContent = "Seleziona se convertire in °C o °F!";
    risultato.style.color = "red";
    return;
  }

  if (modalitaScelta == "c") {
    valoreCalcolato = conversioneFahrenheit(valore);
    risultato.innerHTML = `La conversione in Celsius equivale a: ${valoreCalcolato.toFixed(2)} °C <i class="bi bi-thermometer"></i>`;
    risultato.style.color = "orange";
  } else {
    valoreCalcolato = conversioneCelsius(valore);
    risultato.innerHTML = `La conversione in Fahrenheit equivale a: ${valoreCalcolato.toFixed(2)} °F <i class="bi bi-thermometer"></i>`;
    risultato.style.color = "lightblue";
  }
});
// logica reset
reset.addEventListener("click", function () {
  risultato.textContent = "";
  modalitaScelta = null;
});
