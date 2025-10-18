// List of the planets in planets page
var planetList = [
  "ascendant",
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
];

// Loop through the list and assign the handle function to each button in page
for (let i = 0; i < planetList.length; i++) {
  var button = document.getElementById(planetList[i]);
  if (button) {
    button.addEventListener("click", handleClick.bind(this, planetList[i]));
  }
}

// This will run after user clicks on a planet button
function handleClick(name, event) {
  // Getting the content element for that specific planet
  var elem = document.getElementById(name + "-content");
  // If the element has display none or hasn't any display then display
  if (elem.style.display == "none" || !elem.style.display) {
    elem.style.display = "flex";
    elem.style.opacity = 1;
    // Else toggle, (hide the content)
  } else {
    elem.style.display = "none";
    elem.style.opacity = 0;
  }
}
