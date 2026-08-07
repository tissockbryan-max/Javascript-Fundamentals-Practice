let inputValue = document.querySelector(`.value`);
let fahrenhietValue = document.querySelector(`.fahrenhiet`);
let kelvinValue = document.querySelector(`.kelvin`);
let tempValue = 0;
const resetBtn = document.querySelector(`.reset`);
const convertBtn = document.querySelector(`.convert`);

inputValue = Number(inputValue);

function kelvin() {
    return tempValue = inputValue + 273;
}

function fahrenhiet() {
    return tempValue = (9/5 * inputValue) + 32.0;
}

convertBtn.onclick = function convertTemp() {
    inputValue = document.querySelector(`.value`).value;
    if(isNaN(inputValue)) {
        fahrenhietValue.textContent = `Invalid Input`;
        kelvinValue.textContent = `Reset and input integer`;
    }else {
        kelvinValue.textContent = `Kelvin Temperature: ${kelvin()}K`;
        fahrenhietValue.textContent = `Fahrenhiet Temperature: ${fahrenhiet()}F`;
    }
}

resetBtn.onclick = function resetTemp() {
    kelvinValue.textContent = ``;
    fahrenhietValue.textContent = ``;
}

console.log(typeof(kelvin()));