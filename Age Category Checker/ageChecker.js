const input = document.getElementById(`input`);
const text = document.getElementById(`text`);
const btn = document.getElementById(`btn`);
let age;

btn.onclick = function ageCheck() {
    age = Number(input.value);
    if(age <= 0) {
        text.textContent = `Your are not alive 👼.`;
    }else if(age <= 12) {
        text.textContent = `Your are an adolescent 🧒.`;
    }else if(age <= 17) {
        text.textContent = `Your are an teenager 👨‍💼.`;
    }else {
        text.textContent = `Your are an adult 👨.`;
    }
}