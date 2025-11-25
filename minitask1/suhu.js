const inputCelcius = document.getElementById("celcius");
const konvert = document.getElementById("convert");

const re = document.getElementById("reamur");
const fah = document.getElementById("fahrenheit");
const kel = document.getElementById("kelvin");

konvert.addEventListener("click", function () {
  const c = Number(inputCelcius.value);

  const reamur = (4/5) * c;
  const fahrenheit = (9/5) * c + 32;
  const kelvin = c + 273.15;

  re.textContent = reamur.toFixed(2);
  fah.textContent = fahrenheit.toFixed(2);
  kel.textContent = kelvin.toFixed(2);
});