// s-1: selecting all buttons //
const buttons = document.querySelectorAll("button");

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
    console.log(btn.dataset.value);

    const value = btn.dataset.value;
    currentInput += value;
    display.textContent = currentInput;
  });
});
