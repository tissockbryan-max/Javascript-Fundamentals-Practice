/**
 * VARIABLES:
 * input -> Takes user input
 * text -> Displays a final result
 * btn -> Calls function ageChecker() when clicked
 * age -> Stores input value as a number
 */

const input = document.getElementById(`input`);
const text = document.getElementById(`text`);
const btn = document.getElementById(`btn`);
let age;

btn.addEventListener("click", function ageCheck() {
  /**
   * Function uses if-statements to check age categories
   */

  age = Number(input.value);
  if (age <= 0) {
    text.textContent = `Your are not alive 👼.`;
  } else if (age <= 12) {
    text.textContent = `Your are an adolescent 🧒.`;
  } else if (age <= 17) {
    text.textContent = `Your are an teenager 👨‍💼.`;
  } else {
    text.textContent = `Your are an adult 👨.`;
  }
  event.preventDefault();
});
// });
// btn.onclick = function ageCheck() {
/**
 * Function uses if-statements to check age categories
 */

//   age = Number(input.value);
//   if (age <= 0) {
//     text.textContent = `Your are not alive 👼.`;
//   } else if (age <= 12) {
//     text.textContent = `Your are an adolescent 🧒.`;
//   } else if (age <= 17) {
//     text.textContent = `Your are an teenager 👨‍💼.`;
//   } else {
//     text.textContent = `Your are an adult 👨.`;
//   }
// };
