let inp = document.getElementById("inp");

let sign = document.getElementsByClassName("operand")

let refresh = document.getElementById("refresh")

let equal = document.getElementById("equal")

let DEL = document.getElementById("operator")

const numbers = document.querySelectorAll(".number");

numbers.forEach(button => {
  button.addEventListener("click", function () {
    inp.value += button.textContent;
    if (inp.value.includes("Error")) {
      inp.value = "";
    }
  });
});

DEL.addEventListener("click", function () {
  if (inp.value.endsWith(" ")) {
    inp.value = inp.value.slice(0, -3)
  } else {
    inp.value = inp.value.slice(0, -1)
  }
})

const operators = document.querySelectorAll(".operand");

operators.forEach(button => {
  button.addEventListener("click", function () {
    let lastChar = inp.value.trim(0, -1);

    if (["+", "-", "*", "÷"].includes(lastChar)) {
      return;
    }

    inp.value += " " + button.textContent + " "
  });
});

refresh.addEventListener("click", function () {
  document.getElementById("inp").value = ""
})

equal.addEventListener("click", function () {
let expression = inp.value;
try {
  inp.value = eval(expression)
} catch (error) {
  inp.value = 'Error'
}
})