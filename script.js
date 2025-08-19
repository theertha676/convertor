const units = {
  length: ["meters", "centimeters", "kilometers"],
  temperature: ["celsius", "fahrenheit", "kelvin"],
  weight: ["kilograms", "grams", "pounds"]
};

function loadUnits() {
  let category = document.getElementById("category").value;
  let fromSelect = document.getElementById("fromUnit");
  let toSelect = document.getElementById("toUnit");

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  if (units[category]) {
    units[category].forEach(u => {
      let option1 = new Option(u, u);
      let option2 = new Option(u, u);
      fromSelect.add(option1);
      toSelect.add(option2);
    });
  }
}

function convert() {
  let category = document.getElementById("category").value;
  let value = parseFloat(document.getElementById("inputValue").value);
  let from = document.getElementById("fromUnit").value;
  let to = document.getElementById("toUnit").value;
  let result = 0;

  if (isNaN(value)) {
    showPopup("Enter a valid number!");
    return;
  }

  if (category === "length") {
    let meters;
    if (from === "meters") meters = value;
    if (from === "centimeters") meters = value / 100;
    if (from === "kilometers") meters = value * 1000;

    if (to === "meters") result = meters;
    if (to === "centimeters") result = meters * 100;
    if (to === "kilometers") result = meters / 1000;
  }

  else if (category === "weight") {
    let kg;
    if (from === "kilograms") kg = value;
    if (from === "grams") kg = value / 1000;
    if (from === "pounds") kg = value * 0.4536;

    if (to === "kilograms") result = kg;
    if (to === "grams") result = kg * 1000;
    if (to === "pounds") result = kg / 0.4536;
  }

  else if (category === "temperature") {
    if (from === to) result = value;
    else if (from === "celsius" && to === "fahrenheit") result = (value * 9/5) + 32;
    else if (from === "celsius" && to === "kelvin") result = value + 273.15;
    else if (from === "fahrenheit" && to === "celsius") result = (value - 32) * 5/9;
    else if (from === "fahrenheit" && to === "kelvin") result = (value - 32) * 5/9 + 273.15;
    else if (from === "kelvin" && to === "celsius") result = value - 273.15;
    else if (from === "kelvin" && to === "fahrenheit") result = (value - 273.15) * 9/5 + 32;
  }

  showPopup(`${value} ${from} = ${result.toFixed(2)} ${to}`);
}

/* Show popup with result */
function showPopup(message) {
  document.getElementById("popup-result").innerText = message;
  document.getElementById("popup").style.display = "flex";
}

/* Close popup */
function closePopup() {
  document.getElementById("popup").style.display = "none";
}
