/**
 * PROGRAM: MULTIPLICATION TABLE GENERATOR
 * DATE: 09/08/2026
 * BY: RANJOY-BRYAN
 * 
 * VARIABLES:
 * 
 * number -> Takes user's input.
 * description -> Describes the table.
 * result -> Displays the mult table.
 * btn -> Clicked before table is generated.
 */

let number = document.getElementById('number');
let description = document.createElement('h4');
let result = document.createElement('p');
let btn = document.getElementById('btn')
let count = 1;



btn.onclick = () => {
    /**
     * The function does the following:
     * Creates description -> appends it to HTML file.
     * while count <= 12,
     *      Creates result -> appends it to HTML file.
     *      increase the count.
     */
    
    description.textContent = `${number.value} times table:`;
    document.querySelector('.mult-table').append(description);
    number = Number(number.value); // To change usere input from text -> number.

    while(count <= 12) {
        let result = document.createElement('p');
        result.textContent = `${number} ⨉ ${count} = ${count * number}`;
        document.querySelector('.mult-table').append(result);
        count += 1;
    }
}

btn.addEventListener('click', () => {
    /**
     * This EventListener -> function changes button text
     * after it has been clicked.
     */
    event.target.textContent = 'Generated ✅';
})