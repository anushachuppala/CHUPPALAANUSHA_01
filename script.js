// s-1: selecting all buttons //
const buttons = document.querySelectorAll("button");
const previousDisplay = document.querySelector(".previous-display");
const currentDisplay = document.querySelector(".current-display");

// s-2 : Add EventListeners for all the buttons
// buttons.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     console.log(btn.dataset.value);
//   });
// });

// STEP 3 — Show clicked values on the screen //
let currentInput = "";
const display = document.querySelector(".current-display");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;

    // STEP 4 - writing the calculation for = //
    if (value === "=") {
      currentInput = eval(currentInput);
      currentDisplay.textContent = currentInput;

      // STEP 5 - Handling AC functionality//
    } else if (value === "AC") {
      currentInput = "";
      previousDisplay.textContent = "";
      currentDisplay.textContent = "";
      console.log("values are cleared!!!");

      // STEP 6 - Handling backspace functionality //
    } else if (value === "backspace") {
      currentInput = currentInput.slice(0, -1);
      previousDisplay.textContent = currentInput;
    } else {
      currentInput += value;
      previousDisplay.textContent = currentInput;
    }
  });
});
