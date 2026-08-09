/**
 * PROGRAM: CALCULATOR
 * DATE: 09/08/2026
 * BY: RANJOY-BRYAN
 * 
 * Variable:
 * display -> Takes user input.
 */

const display = document.getElementById('display');


function addToDisplay(input) {
    /**
     * Adds up to what is already
     * on the display.
     */

    display.value += input;
}

function clear() {
    /**
     * Clears the display.
     */

    display.value = 0;
}

function calculate() {
    /**
     * Function does calculation.
     * Uses try/catch method for error
     * reduction.
     */
    
    try{
        display.value = eval(display.value);
    }catch(error) {
        display.value = 'Syntax Error';
    }
}