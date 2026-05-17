// s-1: selecting all buttons //
const buttons = document.querySelectorAll("button");
const previousDisplay = document.querySelector(".previous-display");
const currentDisplay = document.querySelector(".current-display");

// STEP 3 — Show clicked values on the screen //
let currentInput = "";
const display = document.querySelector(".current-display");

// s-2 : Add EventListeners for all the buttons
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;

    // STEP 4 - writing the calculation for = //
    if (value === "=") {
      previousDisplay.textContent = currentInput;
      currentInput = eval(currentInput);
      currentDisplay.textContent = currentInput;

      // STEP 5 - Handling AC functionality//
    } else if (value === "AC") {
      currentInput = "";
      previousDisplay.textContent = "";
      currentDisplay.textContent = "";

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
