/**
 * PROGRAM: TEMPERATURE CONVERTER APP
 * 
 * AUTHOR: TSOALA TISSOCK RANJOY-BRYAN
 * 
 * DATE: 08/08/2026
 */

const inputValue = document.querySelector(`.value`);
const fahrenheiToCelsius = document.getElementById(`fahrenheitToCelsius`);
const celsiusToFahrenheit = document.getElementById(`celsiusToFahrenheit`);
const kelvinToCelsius = document.getElementById(`kelvinToCelsius`);
const celsiusToKelvin = document.getElementById(`celsiusToKelvin`);
const kelvinToFahrenheit = document.getElementById(`kelvinToFahrenheit`);

let ans = document.querySelector(`.ans`);
let resetBtn = document.querySelector(`.reset`);
let convertBtn = document.querySelector(`.convert`);
let temp;

convertBtn.onclick = function convertTemp(temp) {

    /**
     * - This function is called when the [CONVERT] buttton is clicked.
     * - Used to convert temp from one unit to another.
     * - Variable temp -> Carries the entered value.
     */
    
    temp = Number(inputValue.value);
    if(fahrenheiToCelsius.checked) {
        // FORMULA
        ans.textContent = temp + `℃`;
    }else if(celsiusToFahrenheit.checked) {
        temp = (9/5 * temp) + 32.0;
        ans.textContent = temp + `℉`;
    }else if(kelvinToCelsius.checked) {
        temp = temp - 273.15;
        ans.textContent = temp + `℃`;
    }else if(celsiusToKelvin.checked) {
        temp = temp + 273.15;
        ans.textContent = temp + `K`;
    }else if(kelvinToFahrenheit.checked) {
        // FORMULA
        ans.textContent = temp + `℉`;
    }else {
        ans.textContent = `Choose a conversion!`;
    }
}

resetBtn.onclick = function resetTemp() {
    /**
     * - This function is called when the [RESET] button is clicked.
     * - Used to clear out the result section.
     */
    ans.textContent = ``;

}