let screen = document.getElementById("screen");

function add(value) {
  screen.value = screen.value + value;
}

function clearScreen() {
  screen.value = "";
}

function result() {
  screen.value = eval(screen.value);
}